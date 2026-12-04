---
title: "EventNet — Event-Driven Adaptive Neural Computation"
shortTitle: "EventNet"
description: "An independent prototype exploring whether a neural network can learn which parts of a graph to update and when to stop."
category: "Software"
status: "Selected"
context: "Independent ML prototype"
date: "2026"
diagram: "frontier"
tags: ["Recurrent computation", "Learned scheduling", "Adaptive halting", "Graph reasoning"]
repo: "https://github.com/faid0/eventnet-research"
order: 6
---

If some parts of a problem are harder than others, could a neural network learn to spend more computation on them? I started EventNet to explore that question. I use graph reachability because the number of propagation steps varies and several nodes can be plausible places to update next.

## Choosing where to update

Each node carries a hidden state. A shared recurrent update combines that state with features and messages from its neighbors. The event-driven version starts from a source node, keeps a frontier of eligible nodes, and uses a top-k scheduler to choose which states to update. The public repository includes one workflow for directed chains and a second for randomized grid mazes, where eligible nodes can compete for the same update budget.

## What the repository contains

The notebooks provide runnable comparisons with dense recurrence and alternative routing and stopping rules. The research runs are still unverified, and the repository has no verified benchmarks. Counting selected state updates is a way to track the logical budget. Message aggregation and scheduler scoring still use dense tensors, so evaluating hardware cost or inference speed would require separate measurements.
