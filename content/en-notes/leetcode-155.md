---
title: "155. Min Stack"
subtitle: "Build a stack whose minimum can be read in constant time."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Min Stack","最小栈","155","min-stack","栈","Stacks","栈","Stacks","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/min-stack/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Build a stack whose minimum can be read in constant time.

[LeetCode problem statement](https://leetcode.com/problems/min-stack/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Store the current minimum at each depth or maintain an auxiliary stack of minima with counts. Push and pop must keep that information in sync, including duplicate minima.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class MinStack {
    stack<pair<int, int>> entries;
public:
    void push(int value) {
        entries.emplace(value, entries.empty() ? value : min(value, entries.top().second));
    }
    void pop() { entries.pop(); }
    int top() { return entries.top().first; }
    int getMin() { return entries.top().second; }
};
```
