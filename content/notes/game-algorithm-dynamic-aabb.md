---
title: "动态 AABB 树"
subtitle: "动作关卡会反复执行角色周围的重叠查询，场景里还混有静止墙体和快速移动的物体。"
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["动态 AABB 树","Dynamic AABB tree","碰撞与空间查询","dynamic-aabb","game development","算法回顾"]
sources: [{"label":"Box2D · Dynamic Tree","url":"https://box2d.org/documentation/group__tree.html"}]
---

## 开发场景

动作关卡会反复执行角色周围的重叠查询，场景里还混有静止墙体和快速移动的物体。

## 算法原理

叶子代理持有包围盒，上层存子盒的并集。查询剪掉不相交的整棵子树。适当扩大的代理盒可减少缓慢移动时的重插入。

```text
stack = [tree.root]
while node = stack.pop():
  if not overlaps(query, node.bounds): continue
  if node.is_leaf: process_candidate(node.proxy)
  else: stack.push(node.left, node.right)
```

## 怎么复验

记录每次查询访问的内部节点、叶子、精确命中和重插入。代理扩张过大时，重插入减少而候选增多。 [Box2D · Dynamic Tree](https://box2d.org/documentation/group__tree.html)
