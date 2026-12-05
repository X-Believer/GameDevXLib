---
title: "133. Clone Graph"
subtitle: "Deep-copy the undirected graph reachable from a given node."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Clone Graph","克隆图","133","clone-graph","图","Graphs","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/clone-graph/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Deep-copy the undirected graph reachable from a given node.

[LeetCode problem statement](https://leetcode.com/problems/clone-graph/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Map original node identities to clones and register each clone before following edges. Cycles then find an existing copy and shared neighbors stay shared.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    Node* cloneGraph(Node* node) {
        unordered_map<Node*, Node*> copies;
        auto clone = [&](auto&& self, Node* original) -> Node* {
            if (!original) return nullptr;
            if (auto it = copies.find(original); it != copies.end()) return it->second;
            auto* copy = new Node(original->val);
            copies.emplace(original, copy);
            for (auto* neighbor : original->neighbors)
                copy->neighbors.push_back(self(self, neighbor));
            return copy;
        };
        return clone(clone, node);
    }
};
```
