---
title: "155. 最小栈"
subtitle: "实现能常量时间查询最小值的栈。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Min Stack","最小栈","155","min-stack","栈","Stacks","栈","Stacks","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/min-stack/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

实现能常量时间查询最小值的栈。

[力扣原题与用例](https://leetcode.cn/problems/min-stack/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

栈的每一层都保存实际压入值和压入时的全局最小值。最小值重复出现时，各层都有自己的记录，弹掉一个仍能从下面一层读出另一个。

## C++ 实现

```cpp
class MinStack {
    stack<pair<int,int>> data;
public:
    void push(int value) {
        // 每个栈帧保存这一深度的最小值。弹出后，旧最小值随前一个帧恢复。
        const int minimum = data.empty() ? value : min(value,data.top().second);
        data.emplace(value,minimum);
    }

    void pop() { data.pop(); }
    int top() { return data.top().first; }
    int getMin() { return data.top().second; }
};
```

时间复杂度为 **O(1) 每次操作**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

压入 8、3、3 后弹出一个 3，另一个 3 仍是最小值。再弹出一次才恢复为 8。
