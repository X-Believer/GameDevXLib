---
title: "Dynamic AABB tree"
subtitle: "An action level repeatedly queries nearby shapes while mixing static walls and fast-moving objects."
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["动态 AABB 树","Dynamic AABB tree","碰撞与空间查询","dynamic-aabb","game development","算法回顾"]
sources: [{"label":"Box2D · Dynamic Tree","url":"https://box2d.org/documentation/group__tree.html"}]
---

## Where it fits

An action level repeatedly queries nearby shapes while mixing static walls and fast-moving objects.

## How it works

Leaves hold proxies and internal nodes bound both children. A query skips disjoint subtrees. Fat proxies trade broader bounds for fewer reinserts.

```text
stack = [tree.root]
while node = stack.pop():
  if not overlaps(query, node.bounds): continue
  if node.is_leaf: process_candidate(node.proxy)
  else: stack.push(node.left, node.right)
```

## A test to run

Track tree visits, exact hits, and reinserts. Excessive padding can reduce maintenance while making queries costlier. [Box2D · Dynamic Tree](https://box2d.org/documentation/group__tree.html)
