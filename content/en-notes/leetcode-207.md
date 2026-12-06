---
title: "207. Course Schedule"
subtitle: "Determine whether all courses can be completed given prerequisites."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Course Schedule","课程表","207","course-schedule","图论","Graph theory","图","Graphs","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/course-schedule/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Determine whether all courses can be completed given prerequisites.

[LeetCode problem statement](https://leetcode.com/problems/course-schedule/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Queue courses with zero indegree and remove their outgoing edges as they are completed. If fewer than all courses are processed, a cycle still blocks the rest.

## C++ implementation

```cpp
class Solution {
public:
    bool canFinish(int n, vector<vector<int>>& prerequisites) {
        vector<vector<int>> unlocks(n);
        vector<int> needed(n);
        for (const auto& edge : prerequisites) {
            unlocks[edge[1]].push_back(edge[0]);
            ++needed[edge[0]];
        }
        queue<int> ready;
        for (int i = 0; i < n; ++i) if (!needed[i]) ready.push(i);
        int finished = 0;
        while (!ready.empty()) {
            int course = ready.front();
            ready.pop();
            ++finished;
            // Decrement successors only after finishing a prerequisite. Queue a successor once its last requirement clears.
            for (int next : unlocks[course]) if (!--needed[next]) ready.push(next);
        }
        return finished == n;
    }
};
```

Time **O(V+E)**. Auxiliary space **O(V+E)**, excluding the returned result.

## Walk through a test

Courses 0 and 1 depend on each other. Taking independent course 2 still leaves a cycle.
