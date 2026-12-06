---
title: "42. 接雨水"
subtitle: "给定柱状地形，计算下雨后能积多少水。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Trapping Rain Water","接雨水","42","trapping-rain-water","双指针","Two pointers","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/trapping-rain-water/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

给定柱状地形，计算下雨后能积多少水。

[力扣原题与用例](https://leetcode.cn/problems/trapping-rain-water/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

一格能积多少只由左右最高挡板中较矮的那个决定。双指针先结算有较低已知挡板的一边，因为另一侧的边界已能保证该上限。

## C++ 实现

```cpp
class Solution {
public:
    int trap(vector<int>& height) {
        int left = 0, right = static_cast<int>(height.size()) - 1;
        int leftWall = 0, rightWall = 0, water = 0;
        while (left <= right) {
            leftWall = max(leftWall, height[left]);
            rightWall = max(rightWall, height[right]);
            // 两侧各已有一块已探明的挡板。较低一侧的水位上限已经确定，可以结算。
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

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[4,0,2] 的中间格受右墙限制，最多存 2 格水。
