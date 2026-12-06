---
title: "1. 两数之和"
subtitle: "在数组中找出和等于目标值的两个下标，每个位置最多用一次。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Two Sum","两数之和","1","two-sum","哈希","Hashing","哈希表","Hash maps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/two-sum/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在数组中找出和等于目标值的两个下标，每个位置最多用一次。

[力扣原题与用例](https://leetcode.cn/problems/two-sum/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

扫描到 x 时，用哈希表查询已经见过的 target−x，查完再存 x。插入顺序能处理一对相等元素，并排除同一个位置和自己配对。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // 表里只存当前下标之前的数，查询命中时两个下标一定不同。
        unordered_map<long long, int> seen;
        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            const long long need = static_cast<long long>(target) - nums[i];
            if (auto it = seen.find(need); it != seen.end()) return {it->second, i};
            // 先查补数再登记自己，两个相等的元素也能组成合法答案。
            seen.emplace(nums[i], i);
        }
        return {};
    }
};
```

时间复杂度为 **O(n)（平均）**，额外空间为 **O(n)**，返回结果的空间另计。 n 为数组长度。

## 用例走读

输入为 `[3,3]`，目标为 `6`。读到第二个 `3` 时，表里已经有补数 `3` 对应的下标 `0`，于是返回 `[0,1]`。
