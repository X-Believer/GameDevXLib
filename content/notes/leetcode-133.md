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

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
