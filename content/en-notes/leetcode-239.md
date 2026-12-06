---
title: "239. Sliding Window Maximum"
subtitle: "Report the maximum for every window of width K."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sliding Window Maximum","滑动窗口最大值","239","sliding-window-maximum","子串","Substrings","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/sliding-window-maximum/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Report the maximum for every window of width K.

[LeetCode problem statement](https://leetcode.com/problems/sliding-window-maximum/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Keep indices in a decreasing deque. New values remove dominated candidates at the tail. Expired indices leave the head.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> candidates;
        vector<int> result;
        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            if (!candidates.empty() && candidates.front() <= i-k) candidates.pop_front();
            // A newer item at least as large will outlive the tail, so the older candidate can be discarded.
            while (!candidates.empty() && nums[candidates.back()] <= nums[i]) candidates.pop_back();
            candidates.push_back(i);
            if (i+1 >= k) result.push_back(nums[candidates.front()]);
        }
        return result;
    }
};
```

Time **O(n)**. Auxiliary space **O(k)**, excluding the returned result.

## Walk through a test

A width-two scan over [4,4,1,2] handles the tied maxima and then expires both, giving [4,4,2].
