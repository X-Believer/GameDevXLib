---
title: "209. Minimum Size Subarray Sum"
subtitle: "Find the shortest contiguous segment with sum at least the target in a positive array."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Size Subarray Sum","长度最小的子数组","209","minimum-size-subarray-sum","滑动窗口","Sliding window","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/minimum-size-subarray-sum/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/minimum-size-subarray-sum.cpp"}]
---

## Problem

Find the shortest contiguous segment with sum at least the target in a positive array.

[LeetCode problem statement](https://leetcode.com/problems/minimum-size-subarray-sum/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Expand the right edge, then record each valid length while shrinking the left edge. Positivity provides the monotonicity.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/minimum-size-subarray-sum.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

// Sliding window solution.
class Solution {
public:
    int minSubArrayLen(int s, vector<int>& nums) {
        int start = -1, sum = 0, min_size = numeric_limits<int>::max();
        for (int i = 0; i < nums.size(); ++i) {
            sum += nums[i];
            while (sum >= s) {
                min_size = min(min_size, i - start);
                sum -= nums[++start];
            }
        }
        if (min_size == numeric_limits<int>::max()) {
            return 0;
        }
        return min_size;
    }
};
```
