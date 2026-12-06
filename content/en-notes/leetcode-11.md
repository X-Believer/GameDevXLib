---
title: "11. Container With Most Water"
subtitle: "Choose two vertical lines that hold the largest rectangular area of water."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Container With Most Water","盛最多水的容器","11","container-with-most-water","双指针","Two pointers","双指针","Two pointers","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/container-with-most-water/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Choose two vertical lines that hold the largest rectangular area of water.

[LeetCode problem statement](https://leetcode.com/problems/container-with-most-water/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Start with the widest pair. The shorter wall limits the height, so advancing the taller wall only shrinks the width without lifting the bound. Discard the shorter endpoint and keep the best area.

## C++ implementation

```cpp
class Solution {
public:
    int maxArea(vector<int>& height) {
        int left = 0;
        int right = static_cast<int>(height.size()) - 1;
        int best = 0;
        while (left < right) {
            const int limit = min(height[left], height[right]);
            best = max(best, limit * (right - left));
            // Keeping the shorter wall while narrowing the span cannot improve its area.
            if (height[left] <= height[right]) ++left;
            else --right;
        }
        return best;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

For [1,3,3,1], the middle walls hold area 3. The wider outer pair also holds 3 because its height is only 1.
