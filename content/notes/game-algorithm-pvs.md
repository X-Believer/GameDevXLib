---
title: "潜在可见集合 PVS"
subtitle: "室内关卡相邻房间由门洞连接，玩家在某个房间时，渲染提交可以先排除经门洞也看不到的区域。"
kind: "游戏算法"
group: "渲染与空间索引"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["潜在可见集合 PVS","Potentially visible sets","渲染与空间索引","pvs","game development","算法回顾"]
sources: [{"label":"Teller 与 Séquin · Visibility preprocessing","url":"https://people.csail.mit.edu/teller/pubs/siggraph91.pdf"}]
---

## 开发场景

室内关卡相邻房间由门洞连接，玩家在某个房间时，渲染提交可以先排除经门洞也看不到的区域。

## 算法原理

把场景划为区域并保存门户，离线传播经过门户的视线约束，为每个区域记录可能可见的集合。运行时再结合视锥和动态遮挡。

```text
for start_region in regions:
  visible = {start_region}
  propagate_portal_visibility(start_region, unconstrained_view, visible)
  store_conservative_bitset(start_region, visible)
submit = test_current_frustum(potentially_visible[camera_region])
```

## 怎么复验

在 L 形走廊入口测试跨三间房的可见集。预计算应保守，动态打开的门若改变通达性，必须在数据建模时考虑。 [Teller 与 Séquin · Visibility preprocessing](https://people.csail.mit.edu/teller/pubs/siggraph91.pdf)
