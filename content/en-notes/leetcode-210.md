---
title: "210. Course Schedule II"
subtitle: "Return any order of courses that respects prerequisites."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Course Schedule II","课程表 II","210","course-schedule-ii","图","Graphs","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/course-schedule-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Return any order of courses that respects prerequisites.

[LeetCode problem statement](https://leetcode.com/problems/course-schedule-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Start with zero-indegree courses. Removing a course releases each successor edge. An incomplete order signals a cycle.

## C++ implementation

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
        // The output also serves as the queue. All entries before cursor have released their outgoing edges.
        for (size_t cursor = 0; cursor < order.size(); ++cursor)
            for (int next : successors[order[cursor]])
                if (!--before[next]) order.push_back(next);
        // A partial order means a cycle is still blocking courses.
        return order.size() == static_cast<size_t>(n) ? order : vector<int>{};
    }
};
```

Time **O(V+E)**. Auxiliary space **O(V+E)**, excluding the returned result.

## Walk through a test

If 2 depends on 1 and 1 depends on 0, the order is [0,1,2].
