---
title: "Criticality-Aware Motion Planning Using Heterogeneous Graph Neural Networks"
shortTitle: "Criticality-aware motion planning"
description: "I trained a Transformer to rank candidate driving trajectories using a graph representation of the traffic scene and an estimate of its criticality."
category: "Academic"
status: "Featured"
context: "Bachelor’s thesis · TUM"
date: "February 2026"
diagram: "trajectories"
tags: ["Python", "Transformers", "Heterogeneous GNNs", "Motion planning", "CommonRoad"]
order: 1
---

## Why rank trajectories with a learned model?

In each cycle, the Reactive Planner samples candidate trajectories, filters out infeasible ones, and ranks the rest by cost before checking for collisions. Evaluating that cost can become expensive when there are many candidates or when the score needs more information about the scene. I wanted to see how closely a learned scorer could reproduce the planner’s ranking while taking traffic criticality into account.

## How I used scene context

I used the Reactive Planner to generate candidates. A heterogeneous graph neural network encoded the traffic scene and provided both a scenario embedding and a criticality probability. A Transformer took those two signals alongside the candidate trajectory features and predicted a log-cost for each trajectory, as well as an auxiliary criticality score.

## What the evaluation showed

I evaluated the ranking on 2,604 planning cycles generated from CommonRoad scenarios. The main metric, NDCG@3, measures how well the ranking orders the three candidates at the top. I also compared the cost of the selected trajectory with the lowest baseline cost available in each cycle.

<table>
  <caption>Trajectory ranking across 2,604 planning cycles</caption>
  <thead>
    <tr><th scope="col">Metric</th><th scope="col">Result</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Precision at 1 (P@1)</th><td>0.79</td></tr>
    <tr><th scope="row">Precision at 3 (P@3)</th><td>0.90</td></tr>
    <tr><th scope="row">NDCG@3</th><td>0.98</td></tr>
    <tr><th scope="row">Selected the lowest-cost candidate</th><td>77.8%</td></tr>
    <tr><th scope="row">Selected a candidate within 5% of the lowest cost</th><td>92.7%</td></tr>
    <tr><th scope="row">Median regret</th><td>0.00</td></tr>
  </tbody>
</table>

I then replaced the baseline ranking cost with the learned score inside the Reactive Planner. The planner passed 359 of 416 scenarios (86.3%) and failed 57 on the additional evaluation set, matching the baseline’s aggregate result.

Running the scorer inside the planner made the difference between the two evaluation questions concrete for me. Ranking metrics describe how well the scorer follows the cost function, while full planner runs show what happens when the learned score is used to make decisions in simulation.

The thesis received a grade of 1.0.
