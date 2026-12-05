---
title: "918. Maximum Sum Circular Subarray"
subtitle: "Find the maximum nonempty circular subarray sum without reusing an element."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Sum Circular Subarray","环形子数组的最大和","918","maximum-sum-circular-subarray","Kadane 算法","Kadane's algorithm","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/maximum-sum-circular-subarray/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximum-sum-circular-subarray.cpp"}]
---

## Problem

Find the maximum nonempty circular subarray sum without reusing an element.

[LeetCode problem statement](https://leetcode.com/problems/maximum-sum-circular-subarray/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Compare ordinary Kadane with total minus the minimum subarray. Guard against the wrapping candidate representing an empty complement.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximum-sum-circular-subarray.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int maxSubarraySumCircular(vector<int>& A) {
        int total = 0;
        int max_sum = numeric_limits<int>::min(), cur_max = 0;
        int min_sum = numeric_limits<int>::max(), cur_min = 0;
        for (const auto& a : A) {
            cur_max = max(cur_max + a, a);
            max_sum = max(max_sum, cur_max);
            cur_min = min(cur_min + a, a);
            min_sum = min(min_sum, cur_min);
            total += a;
        }
        return max_sum >= 0 ? max(max_sum, total - min_sum) : max_sum;
    }
};
```
