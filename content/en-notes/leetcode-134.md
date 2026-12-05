---
title: "134. Gas Station"
subtitle: "Find a gas station from which the entire circuit is feasible."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Gas Station","加油站","134","gas-station","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/gas-station/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find a gas station from which the entire circuit is feasible.

[LeetCode problem statement](https://leetcode.com/problems/gas-station/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

First check the total net fuel. If the current candidate first fails at i, a start between that candidate and i cannot pass i either. Move the candidate to i+1.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int start = 0, tank = 0, total = 0;
        for (int i = 0; i < gas.size(); ++i) {
            int change = gas[i] - cost[i];
            total += change;
            tank += change;
            if (tank < 0) {
                start = i + 1;
                tank = 0;
            }
        }
        return total < 0 ? -1 : start;
    }
};
```
