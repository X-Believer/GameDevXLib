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

```cpp
class Solution {
public:
    Node* cloneGraph(Node* node) {
        if (!node) return nullptr;
        unordered_map<Node*,Node*> clones{{node,new Node(node->val)}};
        queue<Node*> waiting;
        waiting.push(node);
        while (!waiting.empty()) {
            Node* src = waiting.front();
            waiting.pop();
            Node* target = clones.at(src);
            for (Node* neighbor : src->neighbors) {
                auto [found,newEntry] = clones.try_emplace(neighbor,nullptr);
                if (newEntry) {
                    // Register a clone before enqueuing the original, so cycles can reuse it.
                    found->second = new Node(neighbor->val);
                    waiting.push(neighbor);
                }
                target->neighbors.push_back(found->second);
            }
        }
        return clones.at(node);
    }
};
```

Time **O(V+E) expected**. Auxiliary space **O(V)**, excluding the returned result. V is the number of nodes and E is the number of edges in the adjacency lists.

## Walk through a test

A two-node cycle is cloned as another cycle whose back edge points to the new root.
