---
title: "739. Daily Temperatures"
subtitle: "Report the wait for a strictly warmer day at each position."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Daily Temperatures","每日温度","739","daily-temperatures","栈","Stacks","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/daily-temperatures/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Report the wait for a strictly warmer day at each position.

[LeetCode problem statement](https://leetcode.com/problems/daily-temperatures/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

A monotonic stack holds unresolved indices. Pop and fill their distances when the current temperature is strictly warmer.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        vector<int> waits(temperatures.size());
        vector<int> pending;
        for (int today = 0; today < static_cast<int>(temperatures.size()); ++today) {
            // Equal temperatures do not settle a wait. Pop only when today is strictly warmer.
            while (!pending.empty() && temperatures[today] > temperatures[pending.back()]) {
                const int then = pending.back();
                pending.pop_back();
                waits[then] = today-then;
            }
            pending.push_back(today);
        }
        return waits;
    }
};
```

Time **O(n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

For [70,70,71], the two 70s wait 2 and 1 days, and the last day has no warmer successor.
