---
title: "210. 课程表 II"
subtitle: "给定课程的先修关系，返回一套合法的修读顺序。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Course Schedule II","课程表 II","210","course-schedule-ii","图","Graphs","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/course-schedule-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

给定课程的先修关系，返回一套合法的修读顺序。

[力扣原题与用例](https://leetcode.cn/problems/course-schedule-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

从入度为零的课出发，每移除一门就给后续课程减入度。如果排出的课不足总数，则有环。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> findOrder(int n, vector<vector<int>>& prerequisites) {
        vector<vector<int>> successors(n);
        vector<int> before(n), order;
        for (const auto& edge : prerequisites) {
            successors[edge[1]].push_back(edge[0]);
            ++before[edge[0]];
        }
        for (int i = 0; i < n; ++i) if (!before[i]) order.push_back(i);
        // order 既是结果也是待处理队列，cursor 以前的课程已释放所有出边。
        for (size_t cursor = 0; cursor < order.size(); ++cursor)
            for (int next : successors[order[cursor]])
                if (!--before[next]) order.push_back(next);
        // 未排满说明尚有依赖环，不能把局部顺序当作有效答案。
        return order.size() == static_cast<size_t>(n) ? order : vector<int>{};
    }
};
```

时间复杂度为 **O(V+E)**，额外空间为 **O(V+E)**，返回结果的空间另计。

## 用例走读

2 依赖 1，1 又依赖 0 时，顺序应为 [0,1,2]。
