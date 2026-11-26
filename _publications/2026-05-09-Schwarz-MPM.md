---
title: "An overlapping Schwarz space-time refinement framework for multi-resolution material point method"
collection: publications
permalink: /publications/schwarz-mpm/
date: 2026-11-11
venue: "Computational Mechanics"
paperurl: "https://doi.org/10.1007/s00466-026-02884-6"
excerpt: "Overlapping coarse and fine MPM subdomains enable modular local refinement in space and time for localized deformation and contact."
---

**Zhaofeng Luo**, Minchen Li, Yupeng Jiang

**Computational Mechanics, 2026.** Published November 11, 2026. DOI: [10.1007/s00466-026-02884-6](https://doi.org/10.1007/s00466-026-02884-6).

OS-MPM combines overlapping coarse and fine subdomains with different spatial and temporal resolutions. An MPM-specific Schwarz iteration couples the subdomains through mass-weighted spatial transmission and temporal interpolation, retaining standard MPM discretizations within each subdomain.

Benchmarks include a gravity-driven cantilever, Hertzian contact, and an elastic inclusion. At the finest tested resolution, the inclusion benchmark shows **4.3–9.1× speedups over uniform fine-grid MPM** with comparable center-strip stress error.

[Published paper](https://doi.org/10.1007/s00466-026-02884-6) · [arXiv version](https://arxiv.org/abs/2605.09097) · [Project overview]({{ '/portfolio/schwarz-mpm/' | relative_url }})
