---
layout: home
permalink: /
title: "Zhaofeng Luo"
description: "Zhaofeng Luo is a Computer Science PhD student at Carnegie Mellon University researching GPU physics simulation, contact mechanics, and deformable objects for robotics."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section class="home-intro" aria-labelledby="home-name" data-reveal>
  <div class="home-intro-copy">
    <p class="home-eyebrow">Computer Science PhD student &middot; Carnegie Mellon</p>
    <h1 id="home-name">Zhaofeng Luo <span lang="zh" class="home-name-zh">罗兆丰</span></h1>
    <p class="home-intro-description">I build fast, reliable physics simulation for deformable objects, robotic manipulation, and interactive systems.</p>
    <p class="home-advisor">Advised by Prof. Minchen Li.</p>
    <div class="home-links home-contact">
      <a href="{{ '/files/CV.pdf' | relative_url }}">CV <span class="home-link-arrow" aria-hidden="true"></span></a>
      <a href="{{ '/publications/' | relative_url }}">Publications <span class="home-link-arrow" aria-hidden="true"></span></a>
      <a href="https://github.com/Roushelfy">GitHub <span class="home-link-arrow" aria-hidden="true"></span></a>
      <a href="mailto:zhaofen2@andrew.cmu.edu">Email <span class="home-link-arrow" aria-hidden="true"></span></a>
    </div>
  </div>
  <img class="home-portrait" src="{{ '/images/profile.png' | relative_url }}" alt="Zhaofeng Luo" width="152" height="178" decoding="async" fetchpriority="high">
</section>

<p class="home-news" data-reveal><a href="{{ '/awards/' | relative_url }}">2026 Langtangen Prize</a><span>Co-recipient for barrier-free elastodynamics</span></p>

<section id="research" class="home-research" aria-labelledby="research-heading">
  <div class="home-section-heading" data-reveal><h2 id="research-heading">Selected research</h2><a href="{{ '/portfolio/' | relative_url }}">All research</a></div>

  <article class="home-project home-project-lead" aria-labelledby="bipc-title" data-reveal>
    <div>
      <p class="home-meta">2026 &middot; Preprint &middot; First author</p>
      <h3 id="bipc-title"><a href="{{ '/portfolio/bipc/' | relative_url }}">B-IPC</a></h3>
      <p class="home-project-subtitle">Batched Incremental Potential Contact for robot rollouts</p>
      <p class="home-project-description">GPU-batched contact simulation with shared scene structure and independent numerical decisions for each environment.</p>
      <div class="home-links"><a href="{{ '/portfolio/bipc/' | relative_url }}">Project <span class="home-link-arrow" aria-hidden="true"></span></a><a href="https://arxiv.org/abs/2611.39802">Paper <span class="home-link-arrow" aria-hidden="true"></span></a></div>
    </div>
    <div class="home-lead-result">
      <p class="home-result">Up to 36K environment steps/s</p>
      <p>Strictly converged simulation on one H100.</p>
      <p><strong>4.9–10.0× throughput</strong> over a tuned multi-process CUDA-graph IPC baseline across three deformable simulation benchmarks.</p>
      <details data-animated-details><summary><span class="home-chevron" aria-hidden="true"></span>View contribution</summary><div class="home-detail"><p>Shared topology and sparse structures preserve independent convergence, line searches, collision decisions, and time advancement per environment. In a separate PPO cloth-folding benchmark with a pretrained arm controller, B-IPC reached sustained 90% success in 1.45 median hours versus 4.65 for CGQIPC (five seeds).</p></div></details>
    </div>
  </article>

  <article class="home-project home-project-tapesim" aria-labelledby="tapesim-title" data-reveal>
    <a class="home-media-link home-tapesim-media" href="{{ '/portfolio/tapesim/' | relative_url }}" aria-label="Explore the TapeSim project"><div class="home-tapesim-viewport"><img src="{{ '/images/tapesim-packaging.png' | relative_url }}" width="846" height="150" alt="Five stages of simulated robotic box sealing: closing flaps, attaching tape, dispensing, cutting, and pressing the seal" decoding="async"></div></a>
    <div class="home-project-heading"><h3 id="tapesim-title"><a href="{{ '/portfolio/tapesim/' | relative_url }}">TapeSim</a></h3><p class="home-meta">2026 &middot; Preprint &middot; Sole first author</p></div>
    <p class="home-project-description">Simulating adhesive tape for robotic manipulation—from dispensing and peeling to wrapping and sealing.</p>
    <div class="home-links"><a href="{{ '/portfolio/tapesim/' | relative_url }}">Project <span class="home-link-arrow" aria-hidden="true"></span></a><a href="https://arxiv.org/abs/2609.28766v2">Paper <span class="home-link-arrow" aria-hidden="true"></span></a></div>
    <details data-animated-details><summary><span class="home-chevron" aria-hidden="true"></span>View contribution</summary><div class="home-detail"><p>Developed a reduced wound-roll model with a flexible, reattachable strip supporting dispensing, peeling, sticking, wrapping, and cutting. For 32-turn rolls, mean physics steps are 4.5–8.4× faster at comparable roll motion. Evaluation includes real-motion replays, frozen robot policies, and teleoperated packaging.</p></div></details>
  </article>

  <article class="home-project home-project-split" aria-labelledby="vrdoh-title" data-reveal>
    <a class="home-media-link home-vrdoh-media" href="{{ '/portfolio/portfolio-5/' | relative_url }}" aria-label="Explore the VR-Doh project"><img src="{{ '/images/VR-Doh-Teaser.jpg' | relative_url }}" width="5096" height="2367" alt="Hands-on modeling examples from VR-Doh" loading="lazy" decoding="async"></a>
    <div>
      <p class="home-meta">SIGGRAPH 2025 &middot; ACM TOG &middot; Co-first author</p>
      <h3 id="vrdoh-title"><a href="{{ '/portfolio/portfolio-5/' | relative_url }}">VR-Doh</a></h3>
      <p class="home-project-description">Hands-on 3D modeling with natural hand interaction and real-time elastoplastic simulation.</p>
      <p class="home-recognition">Top 10 Technical Papers Fast Forward</p>
      <div class="home-links"><a href="{{ '/portfolio/portfolio-5/' | relative_url }}">Overview <span class="home-link-arrow" aria-hidden="true"></span></a><a href="https://simulation-intelligence.github.io/VR-Doh/">Project &amp; paper <span class="home-link-arrow" aria-hidden="true"></span></a></div>
      <details data-animated-details><summary><span class="home-chevron" aria-hidden="true"></span>View contribution</summary><div class="home-detail"><p>Designed, implemented, and tested the full VR-Doh system, combining real-time MPM, natural hand interaction, and 3D Gaussian Splatting for appearance-preserving sculpting and deformation.</p></div></details>
    </div>
  </article>
</section>

<section class="home-more-research" aria-labelledby="more-research-heading" data-reveal>
  <div class="home-section-heading"><h2 id="more-research-heading">More research</h2><a href="{{ '/publications/' | relative_url }}">Full publication list <span class="home-link-arrow" aria-hidden="true"></span></a></div>
  <article class="home-research-row"><div><h3><a href="{{ '/portfolio/schwarz-mpm/' | relative_url }}">Overlapping Schwarz space-time refinement for MPM</a></h3><p>Local space-time refinement; 4.3–9.1× speedups over uniform fine-grid MPM in the elastic-inclusion benchmark at the finest tested resolution with comparable stress error.</p></div><p class="home-meta"><a href="https://doi.org/10.1007/s00466-026-02884-6">Computational Mechanics, 2026</a></p></article>
  <article class="home-research-row"><div><h3><a href="{{ '/portfolio/portfolio-8/' | relative_url }}">AGIPC: Adaptive In-Solve Algebraic Coarsening for GPU IPC</a></h3><p>Method testing and performance optimization for adaptive in-solve GPU coarsening.</p></div><p class="home-meta">SIGGRAPH 2026<br>Conference Papers</p></article>
  <article class="home-research-row"><div><h3><a href="{{ '/portfolio/portfolio-4/' | relative_url }}">Penetration-Free Elastodynamics without Barriers</a></h3><p>Method testing and performance optimization for augmented Lagrangian contact simulation. <span class="home-inline-recognition">2026 Langtangen Prize, co-recipient.</span></p></div><p class="home-meta">ACM TOG, 2026<br>Presented at SIGGRAPH 2026</p></article>
</section>

<div class="home-community">
  <section aria-labelledby="open-source-heading" data-reveal>
    <h2 id="open-source-heading">Open source &amp; writing</h2>
    <article class="home-resource"><h3><a href="{{ '/portfolio/portfolio-3/' | relative_url }}">Libuipc</a></h3><p>Contributor to a C++20 GPU framework for incremental potential contact and coupled rigid and deformable simulation.</p><a href="https://spirimirror.github.io/libuipc-web/">Project <span class="home-link-arrow" aria-hidden="true"></span></a></article>
    <article class="home-resource"><h3><a href="{{ '/portfolio/portfolio-7/' | relative_url }}">Physics-based Simulation</a></h3><p>Coauthor of the open online book; GPU solid-simulation tutorial and accompanying course material.</p><div class="home-links"><a href="https://github.com/phys-sim-book/solid-sim-tutorial-gpu">Code <span class="home-link-arrow" aria-hidden="true"></span></a><a href="https://phys-sim-book.github.io/lec4.6-gpu_accel.html">Chapter <span class="home-link-arrow" aria-hidden="true"></span></a></div></article>
  </section>
  <section aria-labelledby="teaching-service-heading" data-reveal>
    <h2 id="teaching-service-heading">Teaching &amp; service</h2>
    <article class="home-resource"><h3>Teaching assistant</h3><p><a href="https://www.cs.cmu.edu/~15369-f26/">CMU 15-369/769</a> &middot; Fall 2026<br>Numerical Methods: Foundations, ML, and Visual Computing</p></article>
    <article class="home-resource"><h3>Reviewer</h3><ul class="home-service-list"><li>SIGGRAPH Asia 2025</li><li>SIGGRAPH 2026</li><li>Eurographics 2026 &middot; Short Papers</li><li>Eurographics 2027 &middot; Full Papers</li></ul></article>
  </section>
</div>

<section class="home-outside" aria-labelledby="outside-heading" data-reveal><h2 id="outside-heading">Outside research</h2><p>I enjoy tennis. At Peking University, I served as captain of the School of EECS tennis team and president of the Student Tennis Association, organizing tournaments and classes.</p></section>
