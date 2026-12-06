---
title: "207. 课程表"
subtitle: "有一组课程前置依赖，判断能否学习全部课程。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Course Schedule","课程表","207","course-schedule","图论","Graph theory","图","Graphs","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/course-schedule/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

有一组课程前置依赖，判断能否学习全部课程。

[力扣原题与用例](https://leetcode.cn/problems/course-schedule/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

先数每门课入度，把无前置的课入队。每完成一门就减少其后继入度；最终处理数少于课程总数，说明仍有环阻塞。

## C++ 实现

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
            // 完成前置课后才减入度，降为零的后续课程才可加入队列。
            for (int next : unlocks[course]) if (!--needed[next]) ready.push(next);
        }
        return finished == n;
    }
};
```

时间复杂度为 **O(V+E)**，额外空间为 **O(V+E)**，返回结果的空间另计。

## 用例走读

0 与 1 互为前置，课程 2 可以先修但无法让这两门课解锁，结果为 false。
