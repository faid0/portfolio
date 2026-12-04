---
title: "Real-Time Criticality-Aware Motion Planning Using GNNs"
description: "An integration study of how a pretrained graph neural network could inform a reactive planner as a traffic scene changes."
category: "Academic"
status: "Featured"
context: "Master’s practical course · TUM"
date: "Summer semester 2026"
diagram: "rolling"
tags: ["Heterogeneous GNNs", "Reactive planning", "Temporal modeling"]
order: 4
---

I investigated how to bring estimates of traffic criticality into a reactive motion planner as a scenario unfolds. The project integrated a pretrained heterogeneous graph neural network with a rolling representation of the scene. Each update used only observations available at that point in time.

The integration used hysteresis, so a change in the planner’s decision depends on both the current estimate and the previous decision. That makes it possible to avoid repeated switching when successive estimates fluctuate near a decision boundary.

## Questions from the integration

The experiments explored distribution shift between the pretrained model’s inputs and the rolling scenes, how to supervise predictions at different points in time, and the runtime budget inside the planner’s loop. Those constraints shaped how I evaluated the integration and remain central to assessing whether it could run in real time.
