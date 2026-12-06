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

```cpp
class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int total = 0, tank = 0, start = 0;
        for (int i = 0; i < static_cast<int>(gas.size()); ++i) {
            const int net = gas[i] - cost[i];
            total += net;
            tank += net;
            // Earlier prefixes of this segment have nonnegative balance. Starting later cannot improve the failed balance at i.
            if (tank < 0) {
                start = i + 1;
                tank = 0;
            }
        }
        return total >= 0 ? start : -1;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

With gas [1,2,3] and cost [3,1,2], total fuel is just sufficient and the valid start is index 1.
