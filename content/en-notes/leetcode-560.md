---
title: "560. Subarray Sum Equals K"
subtitle: "Count contiguous subarrays summing to K."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Subarray Sum Equals K","和为 K 的子数组","560","subarray-sum-equals-k","子串","Substrings","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/subarray-sum-equals-k/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Count contiguous subarrays summing to K.

[LeetCode problem statement](https://leetcode.com/problems/subarray-sum-equals-k/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Look up the prior prefix matching the current sum minus K before inserting the current prefix. Seed a zero prefix.

## C++ implementation

```cpp
class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<long long,int> prior{{0,1}};
        long long sum = 0;
        int answer = 0;
        for (int value : nums) {
            sum += value;
            // Every earlier prefix of sum-k defines a valid interval. Seed zero to include intervals starting at index 0.
            auto hit = prior.find(sum-k);
            if (hit != prior.end()) answer += hit->second;
            ++prior[sum];
        }
        return answer;
    }
};
```

Time **O(n) expected**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

[1,-1,0] has three zero-sum subarrays: [1,-1], the entire array, and the final [0].
