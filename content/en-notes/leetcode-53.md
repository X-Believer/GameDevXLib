---
title: "53. Maximum Subarray"
subtitle: "Find the maximum sum among nonempty contiguous subarrays."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Subarray","最大子数组和","53","maximum-subarray","普通数组","Arrays","Kadane 算法","Kadane's algorithm","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/maximum-subarray/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the maximum sum among nonempty contiguous subarrays.

[LeetCode problem statement](https://leetcode.com/problems/maximum-subarray/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

For each position, either extend the best subarray ending immediately before it or start a new one here. Track the best value across endings and avoid an initial zero for all-negative arrays.

## C++ implementation

```cpp
class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int ending = nums.front(), best = ending;
        for (size_t i = 1; i < nums.size(); ++i) {
            // The best segment ending at i either extends the previous ending or starts at i.
            ending = nums[i] + max(0, ending);
            best = max(best, ending);
        }
        // Starting from a real element keeps the answer nonempty for all-negative inputs.
        return best;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The maximum contiguous sum of [-5,-2,-7] is -2. The answer must be nonempty.
