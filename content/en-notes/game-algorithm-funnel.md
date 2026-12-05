---
title: "Funnel algorithm"
subtitle: "A polygon route through a straight corridor can still produce zigzags if an agent walks through polygon centers."
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["漏斗算法","Funnel algorithm","寻路与导航","funnel","game development","算法回顾"]
sources: [{"label":"Detour · findStraightPath","url":"https://github.com/recastnavigation/recastnavigation/blob/main/Detour/Source/DetourNavMeshQuery.cpp"}]
---

## Where it fits

A polygon route through a straight corridor can still produce zigzags if an agent walks through polygon centers.

## How it works

Turn shared edges into left/right portals. Tighten the funnel until a side crosses the other, emit the opposite corner, and restart from that apex.

```text
apex = start; left = right = start
for portal in corridor_portals_including_goal:
  update the left or right bound using the signed triangle area
  if either bound crosses the opposite bound:
    emit the opposite corner
    restart from that corner's portal and reset both bounds
```

## A test to run

Compare center paths and straightened paths in an L-shaped corridor split by diagonal edges. Keep portal orientation consistent and account for agent radius in the corridor. [Detour · findStraightPath](https://github.com/recastnavigation/recastnavigation/blob/main/Detour/Source/DetourNavMeshQuery.cpp)
