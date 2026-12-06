---
title: "209. Minimum Size Subarray Sum"
subtitle: "Find the shortest contiguous segment with sum at least the target in a positive array."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Size Subarray Sum","长度最小的子数组","209","minimum-size-subarray-sum","滑动窗口","Sliding window","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/minimum-size-subarray-sum/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the shortest contiguous segment with sum at least the target in a positive array.

[LeetCode problem statement](https://leetcode.com/problems/minimum-size-subarray-sum/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Expand the right edge, then record each valid length while shrinking the left edge. Positivity provides the monotonicity.

## C++ implementation

```cpp
class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        const size_t n = nums.size();
        size_t left = 0, best = n+1;
        long long sum = 0;
        for (size_t right = 0; right < n; ++right) {
            sum += nums[right];
            // Positive values mean shrinking always lowers the sum. Record each shorter window while it still qualifies.
            while (sum >= target) {
                best = min(best,right-left+1);
                sum -= nums[left++];
            }
        }
        return best <= n ? static_cast<int>(best) : 0;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

With [2,3,1,2,4,3] and target 7, the final pair [4,3] gives shortest length 2.
