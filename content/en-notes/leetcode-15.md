---
title: "15. 3Sum"
subtitle: "Find all distinct value triples whose sum is zero."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["3Sum","三数之和","15","3sum","双指针","Two pointers","双指针","Two pointers","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/3sum/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find all distinct value triples whose sum is zero.

[LeetCode problem statement](https://leetcode.com/problems/3sum/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Sort, fix the first value, and use two pointers on the remaining suffix. Skip repeated endpoint values after a hit and repeated pivots in the outer loop so each triple is emitted once.

## C++ implementation

```cpp
class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> result;
        const int n = nums.size();
        for (int i = 0; i + 2 < n && nums[i] <= 0; ++i) {
            if (i && nums[i] == nums[i - 1]) continue;
            int left = i + 1, right = n - 1;
            while (left < right) {
                const long long sum = static_cast<long long>(nums[i]) + nums[left] + nums[right];
                // Sorting makes the sum monotone for each pointer move.
                if (sum < 0) ++left;
                else if (sum > 0) --right;
                else {
                    result.push_back({nums[i], nums[left], nums[right]});
                    const int a = nums[left], b = nums[right];
                    // Skip repeated endpoint values after emitting a triplet.
                    while (left < right && nums[left] == a) ++left;
                    while (left < right && nums[right] == b) --right;
                }
            }
        }
        return result;
    }
};
```

Time **O(n²)**. Auxiliary space **O(log n)**, excluding the returned result.

## Walk through a test

Four zeros admit many index triples but only one distinct value triple.
