---
title: "287. Find the Duplicate Number"
subtitle: "Find the repeated number without modifying the array, where values can serve as indices."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find the Duplicate Number","寻找重复数","287","find-the-duplicate-number","技巧","Techniques","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/find-the-duplicate-number/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find the repeated number without modifying the array, where values can serve as indices.

[LeetCode problem statement](https://leetcode.com/problems/find-the-duplicate-number/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Treat each value as a successor index. Since no value is zero, the starting index lies outside the cycle. The entry has both an incoming edge from outside and one from within, identifying the repeated value. After the first Floyd meeting, move one pointer from zero and one from the meeting point at equal speed.

## C++ implementation

```cpp
class Solution {
public:
    int findDuplicate(vector<int>& nums) {
        int slow = 0, fast = 0;
        // Every value is a valid successor. Starting outside the cycle at 0, the entry has two incoming routes.
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);
        for (int fromStart = 0; ; fromStart = nums[fromStart], slow = nums[slow])
            if (fromStart == slow) return fromStart;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Starting at index 0 in [1,3,4,2,2] enters the 2-to-4 cycle at 2.
