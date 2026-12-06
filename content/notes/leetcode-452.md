---
title: "452. 用最少数量的箭引爆气球"
subtitle: "给定一组闭区间，求刺中每个区间所需的最少射击位置。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Number of Arrows to Burst Balloons","用最少数量的箭引爆气球","452","minimum-number-of-arrows-to-burst-balloons","区间","Intervals","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/minimum-number-of-arrows-to-burst-balloons/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

给定一组闭区间，求刺中每个区间所需的最少射击位置。

[力扣原题与用例](https://leetcode.cn/problems/minimum-number-of-arrows-to-burst-balloons/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按最早右端点放箭，能覆盖当前区间且给后续保留最大可能性。只有下个左端点严格超过箭的位置才需补箭。

## C++ 实现

```cpp
class Solution {
public:
    int findMinArrowShots(vector<vector<int>>& points) {
        sort(points.begin(),points.end(),[](const auto& a,const auto& b) { return a[1] < b[1]; });
        int arrows = 0, position = 0;
        for (const auto& balloon : points) {
            if (arrows && balloon[0] <= position) continue;
            // 用最早结束的气球右端作为箭的位置。向左移只会减少能覆盖的后续区间。
            position = balloon[1];
            ++arrows;
        }
        return arrows;
    }
};
```

时间复杂度为 **O(n log n)**，额外空间为 **O(log n)**，返回结果的空间另计。

## 用例走读

[1,2] 与 [2,4] 可以在 2 处同时刺破。[5,8] 需要第二支箭。
