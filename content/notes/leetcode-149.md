---
title: "149. 直线上最多的点数"
subtitle: "求二维平面上同一直线上最多有多少个点。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Max Points on a Line","直线上最多的点数","149","max-points-on-a-line","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/max-points-on-a-line/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求二维平面上同一直线上最多有多少个点。

[力扣原题与用例](https://leetcode.cn/problems/max-points-on-a-line/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

固定一个点，统计到其他点的斜率。用最大公约数把整数方向约分并统一正负，垂直与水平采用稳定约定，避免浮点斜率分组误差。

## C++ 实现

```cpp
class Solution {
public:
    int maxPoints(vector<vector<int>>& points) {
        int best = 1;
        for (int i = 0; i < static_cast<int>(points.size()); ++i) {
            map<pair<int,int>, int> frequency;
            for (int j = i+1; j < static_cast<int>(points.size()); ++j) {
                int x = points[j][0]-points[i][0], y = points[j][1]-points[i][1];
                // 题目保证点互异。用 gcd 归约方向，避免比较浮点斜率。
                const int divisor = gcd(x,y);
                x /= divisor;
                y /= divisor;
                // 一条直线上的反向向量也应该进同一个桶。
                if (x < 0 || (x == 0 && y < 0)) {
                    x = -x;
                    y = -y;
                }
                best = max(best, 1 + ++frequency[{x,y}]);
            }
        }
        return best;
    }
};
```

时间复杂度为 **O(n²(log n+log C))**，额外空间为 **O(n)**，返回结果的空间另计。 C 是坐标差的最大绝对值。每个固定点对所有后继点求 gcd，再用有序映射统计归约方向。

## 用例走读

[0,0]、[1,1]、[-2,-2] 共线，起点两边的相反方向也要统计到一起。
