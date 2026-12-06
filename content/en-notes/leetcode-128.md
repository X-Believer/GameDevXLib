---
title: "128. Longest Consecutive Sequence"
subtitle: "Find the longest run of consecutive integer values in an unsorted array."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Consecutive Sequence","最长连续序列","128","longest-consecutive-sequence","哈希","Hashing","哈希表","Hash maps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/longest-consecutive-sequence/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the longest run of consecutive integer values in an unsorted array.

[LeetCode problem statement](https://leetcode.com/problems/longest-consecutive-sequence/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Put values in a set and start a run only where x−1 is absent. Duplicates disappear naturally and every run is counted from its head once.

## C++ implementation

```cpp
class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<long long> keys(nums.begin(), nums.end());
        int best = 0;
        for (long long start : keys) {
            // Start only at a run's first value so each distinct value is counted once in its run.
            if (keys.count(start - 1)) continue;
            long long next = start + 1;
            while (keys.count(next)) ++next;
            best = max(best, static_cast<int>(next - start));
        }
        return best;
    }
};
```

Time **O(n) expected**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

[100,4,2,1,3,2] has a four-value run from 1 to 4. The duplicate 2 counts once.
