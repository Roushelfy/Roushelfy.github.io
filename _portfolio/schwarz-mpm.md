---
title: "An overlapping Schwarz space-time refinement framework for multi-resolution material point method"
excerpt: "A modular MPM framework for overlapping coarse and fine subdomains with local refinement in both space and time. Published in Computational Mechanics, 2026."
collection: portfolio
permalink: /portfolio/schwarz-mpm/
display_order: 4
short_title: "Overlapping Schwarz MPM"
project_status: "Computational Mechanics · 2026 · First author"
---

**Computational Mechanics, 2026.** Published November 11, 2026. [Published paper](https://doi.org/10.1007/s00466-026-02884-6)

### Authors

**Zhaofeng Luo**, Minchen Li, Yupeng Jiang

### Overview

OS-MPM targets simulations where deformation, contact, and geometric nonlinearity are strongly localized. It divides the domain into overlapping coarse and fine subdomains with heterogeneous spatial and temporal resolutions, so that computation can be concentrated in the regions that need it.

### Method

An overlapping Schwarz iteration couples standard MPM discretizations through mass-weighted spatial transmission and temporal interpolation for sub-cycling. The framework handles nonmatching grids through interface operators, preserving the modular structure of each MPM subdomain.

### Evaluation

Numerical examples include a gravity-driven cantilever beam, Hertzian contact, and an elastic inclusion. In the inclusion benchmark at the finest tested resolution, the framework achieves **4.3–9.1× speedups over uniform fine-grid MPM** with comparable center-strip stress error.

[Published paper](https://doi.org/10.1007/s00466-026-02884-6) · [arXiv version](https://arxiv.org/abs/2605.09097) · [Publication record]({{ '/publications/schwarz-mpm/' | relative_url }})
