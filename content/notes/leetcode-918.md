---
title: "918. 环形子数组的最大和"
subtitle: "在环形数组求非空连续段最大和，每个元素最多使用一次。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Sum Circular Subarray","环形子数组的最大和","918","maximum-sum-circular-subarray","Kadane 算法","Kadane's algorithm","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/maximum-sum-circular-subarray/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在环形数组求非空连续段最大和，每个元素最多使用一次。

[力扣原题与用例](https://leetcode.cn/problems/maximum-sum-circular-subarray/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

直线内的候选用 Kadane；跨边界则用总和减去最小连续段。整段最小值若使补集为空，仍需返回合法的非空最大段。

## C++ 实现

```cpp
class Solution {
public:
    int maxSubarraySumCircular(vector<int>& nums) {
        int total = 0, maxEnd = 0, minEnd = 0, best = INT_MIN, worst = INT_MAX;
        for (int value : nums) {
            total += value;
            maxEnd = value + max(0,maxEnd);
            minEnd = value + min(0,minEnd);
            best = max(best,maxEnd);
            worst = min(worst,minEnd);
        }
        // 跨边界段等于整圈扣掉中间一段。整圈都是最小段时，扣除会得到非法空段。
        if (worst == total) return best;
        return max(best,total-worst);
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[5,-3,5] 可以绕开中部得到 10。[-3,-2] 必须选非空段，结果为 -2。
