---
title: "739. Daily Temperatures"
subtitle: "Report the wait for a strictly warmer day at each position."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Daily Temperatures","每日温度","739","daily-temperatures","栈","Stacks","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/daily-temperatures/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/daily-temperatures.cpp"}]
---

## Problem

Report the wait for a strictly warmer day at each position.

[LeetCode problem statement](https://leetcode.com/problems/daily-temperatures/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

A monotonic stack holds unresolved indices. Pop and fill their distances when the current temperature is strictly warmer.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/daily-temperatures.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(n)

class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        vector<int> result(temperatures.size());
        stack<int> stk;
        for (int i = 0; i < temperatures.size(); ++i) {
            while (!stk.empty() &&
                   temperatures[stk.top()] < temperatures[i]) {
                const auto idx = stk.top(); stk.pop();
                result[idx] = i - idx;
            }
            stk.emplace(i);
        }
        return result;
    }
};
```
