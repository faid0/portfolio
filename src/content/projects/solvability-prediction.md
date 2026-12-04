---
title: "Guiding Motion Planners in Critical Situations via Solvability Prediction"
description: "A study of whether supervised learning can anticipate which critical traffic scenarios a motion planner can solve."
category: "Academic"
status: "Featured"
context: "Master’s practical course · TUM"
date: "Summer semester 2026"
diagram: "solvability"
tags: ["Supervised learning", "Tree-based classifiers", "Motion planning", "Simulation"]
order: 3
---

In this practical course, I looked at whether the information available about a critical traffic scene could help a motion planner decide how to proceed. Could we predict whether that particular planner would find a solution?

## From a traffic scene to a prediction

The approach used features that describe the scenario as input to supervised, tree-based classifiers. Simulation provided a way to evaluate the predictions against the planner’s behavior. The aim was to see whether a prediction made from the scene could give the planner a useful signal for a planning decision.

One question the project raises is how to use that signal when it is uncertain. A classification made about a scenario and a decision made during planning have different consequences, so both matter when evaluating how the predictor could be used.
