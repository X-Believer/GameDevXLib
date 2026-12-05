---
title: "漏斗算法"
subtitle: "导航给出一串经过的多边形，沿每块面中心走会让角色在笔直走廊里多次折向。"
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["漏斗算法","Funnel algorithm","寻路与导航","funnel","game development","算法回顾"]
sources: [{"label":"Detour · findStraightPath","url":"https://github.com/recastnavigation/recastnavigation/blob/main/Detour/Source/DetourNavMeshQuery.cpp"}]
---

## 开发场景

导航给出一串经过的多边形，沿每块面中心走会让角色在笔直走廊里多次折向。

## 算法原理

把相邻多边形的共有边当作左右门柱。沿走廊收紧两边视线，一侧越过另一侧时将对侧门柱定为拐点，再从新的尖端继续。

```text
apex = start; left = right = start
for portal in corridor_portals_including_goal:
  update the left or right bound using the signed triangle area
  if either bound crosses the opposite bound:
    emit the opposite corner
    restart from that corner's portal and reset both bounds
```

## 怎么复验

给 L 形走廊加一条斜分割线，比较连接面心和拉直后的拐点。确保门柱采用一致的左右顺序，路径有效半径由导航走廊的边界处理。 [Detour · findStraightPath](https://github.com/recastnavigation/recastnavigation/blob/main/Detour/Source/DetourNavMeshQuery.cpp)
