---
title: "134. 加油站"
subtitle: "在环路加油站里找能绕完一圈的出发站。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Gas Station","加油站","134","gas-station","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/gas-station/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在环路加油站里找能绕完一圈的出发站。

[力扣原题与用例](https://leetcode.cn/problems/gas-station/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

总油量与总消耗先决定有没有解。若从当前候选出发在 i 首次油量为负，候选到 i 的任何站都无法撑过 i，可将新起点移到 i+1。

## C++ 实现

```cpp
class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int total = 0, tank = 0, start = 0;
        for (int i = 0; i < static_cast<int>(gas.size()); ++i) {
            const int net = gas[i] - cost[i];
            total += net;
            tank += net;
            // 本段此前的前缀油量都非负。略过一个这样的前缀从中途出发，只会让到 i 的油量更少或相等。
            if (tank < 0) {
                start = i + 1;
                tank = 0;
            }
        }
        return total >= 0 ? start : -1;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

gas 为 [1,2,3]、cost 为 [3,1,2] 时总站油量刚够，应从下标 1 出发。
