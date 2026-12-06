---
title: "152. Maximum Product Subarray"
subtitle: "Find the maximum product among nonempty contiguous subarrays."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Product Subarray","乘积最大子数组","152","maximum-product-subarray","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/maximum-product-subarray/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find the maximum product among nonempty contiguous subarrays.

[LeetCode problem statement](https://leetcode.com/problems/maximum-product-subarray/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Keep both maximum and minimum products ending at the current cell because a negative value swaps their roles. Compare with starting a new segment, and let zero reset growth.

## C++ implementation

```cpp
class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int high = nums.front(), low = high, best = high;
        for (size_t i = 1; i < nums.size(); ++i) {
            const int value = nums[i];
            // A negative number reverses the ordering, turning the previous minimum into a maximum candidate.
            const int first = high * value, second = low * value;
            high = max({value,first,second});
            low = min({value,first,second});
            best = max(best,high);
        }
        return best;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Two sign flips make the whole interval [-2,3,-4] reach product 24.
