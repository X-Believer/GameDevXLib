---
title: "133. 克隆图"
subtitle: "深拷贝给定起点可达的无向图。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Clone Graph","克隆图","133","clone-graph","图","Graphs","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/clone-graph/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

深拷贝给定起点可达的无向图。

[力扣原题与用例](https://leetcode.cn/problems/clone-graph/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

建立原节点指针到副本的映射，遇到节点时先登记副本，再处理邻接边。这样环会回到已存在的副本，而共享邻居也不会被重复复制。

## C++ 实现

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
                    // 先登记副本，再把原节点入队展开邻居，环不会重复创建同一节点。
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

时间复杂度为 **O(V+E)（平均）**，额外空间为 **O(V)**，返回结果的空间另计。 V 为节点数，E 为边数。原图用邻接表表示。

## 用例走读

两个互相连接的节点复制后也应形成环，副本回边指向新根节点。
