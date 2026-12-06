---
title: "11. 盛最多水的容器"
subtitle: "选两根竖线当容器边界，最大化可装水的面积。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Container With Most Water","盛最多水的容器","11","container-with-most-water","双指针","Two pointers","双指针","Two pointers","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/container-with-most-water/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

选两根竖线当容器边界，最大化可装水的面积。

[力扣原题与用例](https://leetcode.cn/problems/container-with-most-water/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

面积由较短竖线和两线距离决定。先考察最宽一对，收缩时只能移动较短侧有机会抬高高度上限；移动较长侧时宽度缩小且高度上限不升。

## C++ 实现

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
            // 固定较短侧再缩小宽度无法增加面积，只保留可能换到更高挡板的方向。
            if (height[left] <= height[right]) ++left;
            else --right;
        }
        return best;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,3,3,1] 的最佳挡板在中间，容积是 3。两端虽然更宽，高度只有 1，同样得到 3。
