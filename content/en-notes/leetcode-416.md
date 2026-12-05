---
title: "416. Partition Equal Subset Sum"
subtitle: "Decide whether positive integers can be split into equal-sum subsets."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Partition Equal Subset Sum","分割等和子集","416","partition-equal-subset-sum","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/partition-equal-subset-sum/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/partition-equal-subset-sum.cpp"}]
---

## Problem

Decide whether positive integers can be split into equal-sum subsets.

[LeetCode problem statement](https://leetcode.com/problems/partition-equal-subset-sum/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

The total must be even. Solve subset sum for half, updating targets backward so each input is used at most once.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/partition-equal-subset-sum.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n * s), s is the sum of nums.
// Space: O(s)

class Solution {
public:
    bool canPartition(vector<int>& nums) {
       const auto sum = accumulate(nums.cbegin(), nums.cend(), 0);
       if (sum % 2) {
           return false;
       }

       vector<bool> dp(sum / 2 + 1);
       dp[0]  = true;
       for (const auto& num : nums) {
           for (int i = dp.size() - 1; i >= 0; --i) {
               if (num <= i) {
                   dp[i] = dp[i] || dp[i - num];
               }
           }
       }
       return dp.back();
    }
};
```
