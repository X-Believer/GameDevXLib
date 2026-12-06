---
title: "918. Maximum Sum Circular Subarray"
subtitle: "Find the maximum nonempty circular subarray sum without reusing an element."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Sum Circular Subarray","环形子数组的最大和","918","maximum-sum-circular-subarray","Kadane 算法","Kadane's algorithm","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/maximum-sum-circular-subarray/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the maximum nonempty circular subarray sum without reusing an element.

[LeetCode problem statement](https://leetcode.com/problems/maximum-sum-circular-subarray/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Compare ordinary Kadane with total minus the minimum subarray. Guard against the wrapping candidate representing an empty complement.

## C++ implementation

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
        // A wraparound is the total minus a middle segment. Removing the whole array would leave an invalid empty segment.
        if (worst == total) return best;
        return max(best,total-worst);
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[5,-3,5] wraps for 10. The all-negative [-3,-2] must select a nonempty segment worth -2.
