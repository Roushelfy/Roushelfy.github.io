---
title: "BIPC: Batched Incremental Potential Contact for Robot Rollouts"
excerpt: "Batched GPU contact simulation with shared topology and independent numerical decisions per environment. Research project; manuscript in preparation."
collection: portfolio
permalink: /portfolio/bipc/
display_order: 0
short_title: "BIPC"
project_status: "Research project · Manuscript in preparation"
---

**Research project · Manuscript in preparation**

### Overview

I developed BIPC, a GPU-batched incremental potential contact simulator for repeated deformable simulation and robot rollouts. It shares scene topology and sparse structures while preserving each environment's own convergence, line searches, collision decisions, and physical time.

### System Design

- Store shared mesh connectivity, sparse patterns, and collision hierarchies once for repeated scenes.
- Keep Newton and Krylov solves, line searches, and collision bounds independent for each environment.
- Pool solver stages on the GPU and advance completed environments without waiting for the entire batch.

### Simulation Throughput

On one **NVIDIA H100 with 80 GB memory**, BIPC reaches **up to 36K strictly converged environment steps/s**. Across block press, cloth press, and Franka cloth-folding benchmarks, throughput is **4.9–10.0×** that of a tuned multi-process CUDA-graph IPC baseline. Comparisons use each system's best tested configuration and report median paired throughput ratios.

### Robot Learning

In one from-scratch PPO training run, a cloth-folding policy reaches **120/128 successful evaluation episodes after 15 hours on one H100**. This training time includes policy updates and periodic evaluations. The result is a single training run; the throughput measurements above describe the separate strictly converged simulation benchmarks.
