---
title: "42. Trapping Rain Water"
subtitle: "Calculate how much water an elevation profile can hold."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Trapping Rain Water","接雨水","42","trapping-rain-water","双指针","Two pointers","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/trapping-rain-water/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Calculate how much water an elevation profile can hold.

[LeetCode problem statement](https://leetcode.com/problems/trapping-rain-water/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Water above a cell is bounded by the smaller of the highest walls to its left and right. Two pointers can settle the side with the lower known bound because the other side cannot lower that figure.

## C++ implementation

```cpp
class Solution {
public:
    int trap(vector<int>& height) {
        int left = 0, right = static_cast<int>(height.size()) - 1;
        int leftWall = 0, rightWall = 0, water = 0;
        while (left <= right) {
            leftWall = max(leftWall, height[left]);
            rightWall = max(rightWall, height[right]);
            // Each side has a known wall. The lower one already bounds the water on its side.
            if (leftWall <= rightWall) {
                water += leftWall - height[left];
                ++left;
            } else {
                water += rightWall - height[right];
                --right;
            }
        }
        return water;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The center of [4,0,2] holds 2 units, limited by its right wall.
