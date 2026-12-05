---
title: "Wave Function Collapse"
subtitle: "房间生成器有走廊、门口和带墙图块，希望邻接关系有一致的视觉逻辑。"
kind: "游戏算法"
group: "程序化生成"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Wave Function Collapse","Wave Function Collapse","程序化生成","wfc","game development","算法回顾"]
sources: [{"label":"Maxim Gumin · WFC","url":"https://github.com/mxgmn/WaveFunctionCollapse"}]
---

## 开发场景

房间生成器有走廊、门口和带墙图块，希望邻接关系有一致的视觉逻辑。

## 算法原理

每格先持有可用图块集合，选择低熵格固定一个图块，再删除邻格无法与它匹配的候选，直至约束稳定或发生矛盾。

```text
while unresolved_cell_exists():
  cell = select_minimum_entropy_cell()
  freeze(cell, weighted_random_candidate(cell))
  propagate_incompatible_neighbor_removals(cell)
  if any_domain_is_empty(): return contradiction
```

## 怎么复验

故意加入互相排斥的边界条件，确认矛盾可退出或回溯。局部接缝都合法时也要检查入口和出口是否连通。 [Maxim Gumin · WFC](https://github.com/mxgmn/WaveFunctionCollapse)
