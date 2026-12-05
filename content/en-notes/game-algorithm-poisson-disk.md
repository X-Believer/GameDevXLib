---
title: "Poisson-disk sampling"
subtitle: "A forest generator needs random-looking trees without tightly packed clumps or a visible lattice."
kind: "游戏算法"
group: "程序化生成"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["泊松圆盘采样","Poisson-disk sampling","程序化生成","poisson-disk","game development","算法回顾"]
sources: [{"label":"Robert Bridson · Fast Poisson Disk Sampling","url":"https://www.cs.ubc.ca/~rbridson/docs/bridson-siggraph07-poissondisk.pdf"}]
---

## Where it fits

A forest generator needs random-looking trees without tightly packed clumps or a visible lattice.

## How it works

Spawn candidates in an annulus around active points. A uniform grid limits distance checks, and bounded failed attempts retire a point.

```text
active = [first_sample]; samples = [first_sample]
while active is not empty:
  p = random_choice(active)
  for attempt in range(k):
    q = random_point_in_annulus(p, r, 2*r)
    if in_domain(q) and neighbors_far_enough(q, r): add_and_continue(q)
  if no_candidate_was_added: active.remove(p)
```

## A test to run

Measure minimum neighbor distance and density on a fixed seed. Decide whether a projected terrain requires planar or surface spacing. [Robert Bridson · Fast Poisson Disk Sampling](https://www.cs.ubc.ca/~rbridson/docs/bridson-siggraph07-poissondisk.pdf)
