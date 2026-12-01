---
title: "B-IPC: Batched Incremental Potential Contact for Robot Rollouts"
excerpt: "Batched GPU contact simulation with shared topology and independent numerical decisions per environment. First-author arXiv preprint."
collection: portfolio
permalink: /portfolio/bipc/
display_order: 0
short_title: "B-IPC"
project_status: "2026 · Preprint · First author"
---

**2026 · First-author preprint** · [arXiv:2611.39802](https://arxiv.org/abs/2611.39802) · [Publication details]({{ '/publications/bipc/' | relative_url }})

### Overview

I developed B-IPC, a GPU-batched incremental potential contact simulator for repeated deformable simulation and robot rollouts. It shares scene topology and sparse structures while preserving each environment's own convergence, line searches, collision decisions, and physical time.

### System Design

- Store shared mesh connectivity, sparse patterns, and collision hierarchies once for repeated scenes.
- Keep Newton and Krylov solves, line searches, and collision bounds independent for each environment.
- Pool solver stages on the GPU and advance completed environments without waiting for the entire batch.

### Simulation Throughput

On one **NVIDIA H100 with 80 GB memory**, B-IPC reaches **up to 36K strictly converged environment steps/s**. Across block press, cloth press, and Franka cloth-folding benchmarks, throughput is **4.9–10.0×** that of a tuned multi-process CUDA-graph IPC baseline. Comparisons use each system's best tested configuration and report median paired throughput ratios.

### Robot Learning

In the paper’s PPO cloth-folding benchmark, both methods start with a pretrained arm controller. Across five seeds, B-IPC reached sustained 90% success in **1.45 median hours versus 4.65 hours for CGQIPC**, a **3.2×** speedup in time to target (95% bootstrap interval: 1.4–7.5×). This is an end-to-end training result, separate from the strictly converged simulation throughput above.
