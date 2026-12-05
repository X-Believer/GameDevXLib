---
title: "Potentially visible sets"
subtitle: "Indoor rooms connect through openings. Rendering can reject regions that cannot be seen through any sequence of portals."
kind: "游戏算法"
group: "渲染与空间索引"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["潜在可见集合 PVS","Potentially visible sets","渲染与空间索引","pvs","game development","算法回顾"]
sources: [{"label":"Teller 与 Séquin · Visibility preprocessing","url":"https://people.csail.mit.edu/teller/pubs/siggraph91.pdf"}]
---

## Where it fits

Indoor rooms connect through openings. Rendering can reject regions that cannot be seen through any sequence of portals.

## How it works

Partition space into cells, bound visibility through portals offline, and store a conservative set. Apply camera-frustum and dynamic tests at runtime.

```text
for start_region in regions:
  visible = {start_region}
  propagate_portal_visibility(start_region, unconstrained_view, visible)
  store_conservative_bitset(start_region, visible)
submit = test_current_frustum(potentially_visible[camera_region])
```

## A test to run

Inspect visibility from an L-shaped corridor. Model doors conservatively where their state changes visibility. [Teller 与 Séquin · Visibility preprocessing](https://people.csail.mit.edu/teller/pubs/siggraph91.pdf)
