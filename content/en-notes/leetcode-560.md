---
title: "560. Subarray Sum Equals K"
subtitle: "Count contiguous subarrays summing to K."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Subarray Sum Equals K","和为 K 的子数组","560","subarray-sum-equals-k","子串","Substrings","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/subarray-sum-equals-k/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/subarray-sum-equals-k.cpp"}]
---

## Problem

Count contiguous subarrays summing to K.

[LeetCode problem statement](https://leetcode.com/problems/subarray-sum-equals-k/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Look up the prior prefix matching the current sum minus K before inserting the current prefix. Seed a zero prefix.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/subarray-sum-equals-k.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(n)

class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        auto result{0};
        auto accumulated_sum{0};
        unordered_map<int, int> lookup;
        ++lookup[0];
        for (const auto& num : nums) {
            accumulated_sum += num;
            result += lookup[accumulated_sum - k];
            ++lookup[accumulated_sum];
        }
        return result;
    }
};
```
