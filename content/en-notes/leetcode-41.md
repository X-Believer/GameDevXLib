---
title: "41. First Missing Positive"
subtitle: "Find the smallest missing positive in linear time and constant extra space."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["First Missing Positive","缺失的第一个正数","41","first-missing-positive","普通数组","Arrays","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/first-missing-positive/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find the smallest missing positive in linear time and constant extra space.

[LeetCode problem statement](https://leetcode.com/problems/first-missing-positive/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

The answer lies between 1 and n+1. Use the array as its own index table and place x at x−1 when valid. Stop swapping if the destination already holds x, then find the first mismatch.

## C++ implementation

```cpp
class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        const int n = nums.size();
        for (int i = 0; i < n; ++i) {
            while (nums[i] >= 1 && nums[i] <= n) {
                const int home = nums[i] - 1;
                // If the destination already holds the value, another swap cannot make progress.
                if (nums[home] == nums[i]) break;
                swap(nums[i], nums[home]);
            }
        }
        // A length-n array can hold 1 through n. If all are present, return n+1.
        for (int i = 0; i < n; ++i) if (nums[i] != i + 1) return i + 1;
        return n + 1;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[1,1,-1] must stop swapping duplicate 1s and return 2.
