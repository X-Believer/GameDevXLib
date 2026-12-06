---
title: "53. 最大子数组和"
subtitle: "求连续非空子数组的最大和。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Subarray","最大子数组和","53","maximum-subarray","普通数组","Arrays","Kadane 算法","Kadane's algorithm","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/maximum-subarray/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求连续非空子数组的最大和。

[力扣原题与用例](https://leetcode.cn/problems/maximum-subarray/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把状态定义为以当前元素结尾的最大和。下一步只能接到旧段，或从当前元素重新开始，并在扫描时保留全局最大值；初值不能直接取零。

## C++ 实现

```cpp
class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int ending = nums.front(), best = ending;
        for (size_t i = 1; i < nums.size(); ++i) {
            // 以 i 结尾的最优区间只可能延续上一段，或从 nums[i] 重新起步。
            ending = nums[i] + max(0, ending);
            best = max(best, ending);
        }
        // 初始值取实际元素，因此全为负数时仍能返回一个非空区间。
        return best;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[-5,-2,-7] 的最大连续和为 -2，空段的零不算候选。
