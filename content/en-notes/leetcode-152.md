---
title: "152. Maximum Product Subarray"
subtitle: "Find the maximum product among nonempty contiguous subarrays."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Product Subarray","乘积最大子数组","152","maximum-product-subarray","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/maximum-product-subarray/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximum-product-subarray.cpp"}]
---

## Problem

Find the maximum product among nonempty contiguous subarrays.

[LeetCode problem statement](https://leetcode.com/problems/maximum-product-subarray/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Keep both maximum and minimum products ending at the current cell because a negative value swaps their roles. Compare with starting a new segment, and let zero reset growth.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximum-product-subarray.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int result = numeric_limits<int>::min();
        int curr_min = 1, curr_max = 1;
        for (const auto& num : nums) {
            tie(curr_min, curr_max) = pair(min({num, curr_min * num, curr_max * num}),
                                           max({num, curr_min * num, curr_max * num}));
            result = max(result, curr_max);
        }
        return result;
    }
};
```
