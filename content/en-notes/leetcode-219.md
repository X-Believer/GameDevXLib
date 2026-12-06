---
title: "219. Contains Duplicate II"
subtitle: "Decide whether equal values occur within K indices of each other."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Contains Duplicate II","存在重复元素 II","219","contains-duplicate-ii","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/contains-duplicate-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Decide whether equal values occur within K indices of each other.

[LeetCode problem statement](https://leetcode.com/problems/contains-duplicate-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Keep the last index per value. If the nearest previous index is too far away, every earlier occurrence is farther.

## C++ implementation

```cpp
class Solution {
public:
    bool containsNearbyDuplicate(vector<int>& nums, int k) {
        unordered_map<int,int> recent;
        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            auto where = recent.find(nums[i]);
            // Only the most recent occurrence can be closest to i. Check it before replacing its position.
            if (where != recent.end() && i-where->second <= k) return true;
            recent[nums[i]] = i;
        }
        return false;
    }
};
```

Time **O(n) expected**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

The equal values in [1,2,1] are two positions apart, so k=2 works and k=1 fails.
