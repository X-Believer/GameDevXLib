---
title: "Wave Function Collapse"
subtitle: "A room generator combines wall, corridor, and doorway tiles under adjacency rules."
kind: "游戏算法"
group: "程序化生成"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Wave Function Collapse","Wave Function Collapse","程序化生成","wfc","game development","算法回顾"]
sources: [{"label":"Maxim Gumin · WFC","url":"https://github.com/mxgmn/WaveFunctionCollapse"}]
---

## Where it fits

A room generator combines wall, corridor, and doorway tiles under adjacency rules.

## How it works

Keep a candidate set per cell, resolve a low-entropy cell, and propagate removals until stable or contradictory.

```text
while unresolved_cell_exists():
  cell = select_minimum_entropy_cell()
  freeze(cell, weighted_random_candidate(cell))
  propagate_incompatible_neighbor_removals(cell)
  if any_domain_is_empty(): return contradiction
```

## A test to run

Force conflicting boundary rules to test recovery. Run a reachability check even when all local edges match. [Maxim Gumin · WFC](https://github.com/mxgmn/WaveFunctionCollapse)
