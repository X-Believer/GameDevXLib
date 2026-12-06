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

Store each pushed value together with the minimum at that depth. Equal minima have independent entries, so popping one still exposes the other as the minimum.

## C++ implementation

```cpp
class MinStack {
    stack<pair<int,int>> data;
public:
    void push(int value) {
        // Store the minimum at each depth so popping naturally restores the previous minimum.
        const int minimum = data.empty() ? value : min(value,data.top().second);
        data.emplace(value,minimum);
    }

    void pop() { data.pop(); }
    int top() { return data.top().first; }
    int getMin() { return data.top().second; }
};
```

Time **O(1) per operation**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

After pushing 8,3,3, one pop leaves a minimum of 3. A second pop restores 8.
