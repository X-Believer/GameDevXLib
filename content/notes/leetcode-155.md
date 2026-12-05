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

入栈时为该深度保存当前最小值，或用辅助栈保存最小值及出现次数。出栈与最小值记录同步，重复最小值尤其需要检查。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
