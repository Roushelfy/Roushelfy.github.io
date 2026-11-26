#!/usr/bin/env python3
"""Build files/CV.pdf from files/CV.tex with TeX Live or Tectonic.

Run from any directory: python3 scripts/build_cv.py
TeX Live needs Latin Modern, geometry, microtype, enumitem, titlesec,
fancyhdr, and hyperref. Build products stay in the site's excluded tmp/.
"""

from pathlib import Path
import os
import shutil
import subprocess
import tempfile


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "files" / "CV.tex"
OUTPUT = ROOT / "files" / "CV.pdf"
TEMP = ROOT / "tmp"


def run(command, *, cwd, env):
    result = subprocess.run(command, cwd=cwd, env=env, capture_output=True, text=True)
    if result.returncode:
        raise RuntimeError(" ".join(command) + "\n" + (result.stdout + result.stderr)[-8000:])
    return result.stdout


def tex_lookup(name, env):
    lookup = shutil.which("kpsewhich")
    if not lookup:
        return ""
    return subprocess.run([lookup, name], env=env, capture_output=True, text=True).stdout.strip()


def main():
    TEMP.mkdir(exist_ok=True)
    env = os.environ.copy()
    with tempfile.TemporaryDirectory(prefix="cv-", dir=TEMP) as directory:
        build = Path(directory)
        pdflatex = shutil.which("pdflatex")
        if pdflatex:
            # Some minimal Debian images have TeX assets but no generated indexes.
            # Search those existing trees directly, without changing system config.
            if not tex_lookup("article.cls", env):
                trees = [Path("/usr/share/texlive/texmf-dist"), Path("/usr/share/texmf")]
                trees = [str(tree) for tree in trees if tree.exists()]
                if trees:
                    env["TEXMF"] = "{" + ",".join(trees) + "}"
            if not tex_lookup("article.cls", env):
                raise RuntimeError("TeX Live's LaTeX files are missing. Install a LaTeX distribution.")

            format_flag = []
            if not tex_lookup("pdflatex.fmt", env):
                pdftex = shutil.which("pdftex")
                if not pdftex:
                    raise RuntimeError("pdftex is required to initialize the LaTeX format.")
                run([pdftex, "-ini", "-etex", "-interaction=nonstopmode", "-halt-on-error",
                     "-jobname=pdflatex", "-progname=pdflatex", "pdflatex.ini"], cwd=build, env=env)
                format_flag = ["-fmt=" + str(build / "pdflatex.fmt")]

            # Latin Modern is the only font family used by this document.
            if not tex_lookup("pdftex.map", env):
                lm_map = tex_lookup("lm.map", env)
                if not lm_map:
                    raise RuntimeError("Latin Modern's font map is missing. Install Latin Modern.")
                shutil.copyfile(lm_map, build / "pdftex.map")
                env["TEXFONTMAPS"] = str(build) + os.pathsep

            command = [pdflatex, *format_flag, "-interaction=nonstopmode", "-halt-on-error",
                       "-output-directory=" + str(build), str(SOURCE)]
            for _ in range(2):
                run(command, cwd=ROOT, env=env)
        elif shutil.which("tectonic"):
            run([shutil.which("tectonic"), "--keep-logs", "--outdir", str(build), str(SOURCE)],
                cwd=ROOT, env=env)
        else:
            raise RuntimeError("Install TeX Live (pdflatex) or Tectonic to build the CV.")

        pdf = build / "CV.pdf"
        if not pdf.exists() or pdf.stat().st_size < 1000:
            raise RuntimeError("The build did not produce a valid PDF.")
        log = build / "CV.log"
        if log.exists():
            log_text = log.read_text(errors="replace")
            (TEMP / "cv-build.log").write_text(log_text)
            problems = [line for line in log_text.splitlines() if "Overfull" in line]
            if problems:
                raise RuntimeError("Layout overflow; fix before publishing:\n" + "\n".join(problems))
        shutil.copyfile(pdf, OUTPUT)
        print(f"Built {OUTPUT}")


if __name__ == "__main__":
    main()
