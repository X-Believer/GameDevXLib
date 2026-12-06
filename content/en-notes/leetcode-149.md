---
title: "149. Max Points on a Line"
subtitle: "Find the largest number of collinear points in a plane."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Max Points on a Line","直线上最多的点数","149","max-points-on-a-line","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/max-points-on-a-line/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the largest number of collinear points in a plane.

[LeetCode problem statement](https://leetcode.com/problems/max-points-on-a-line/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Anchor at one point and count normalized integer directions to the rest. Divide by the GCD and choose consistent signs and special forms for vertical and horizontal lines.

## C++ implementation

```cpp
class Solution {
public:
    int maxPoints(vector<vector<int>>& points) {
        int best = 1;
        for (int i = 0; i < static_cast<int>(points.size()); ++i) {
            map<pair<int,int>, int> frequency;
            for (int j = i+1; j < static_cast<int>(points.size()); ++j) {
                int x = points[j][0]-points[i][0], y = points[j][1]-points[i][1];
                // With distinct points, normalize the direction by its gcd instead of dividing floats.
                const int divisor = gcd(x,y);
                x /= divisor;
                y /= divisor;
                // Opposite vectors belong to the same line, so choose one canonical sign.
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

Time **O(n²(log n+log C))**. Auxiliary space **O(n)**, excluding the returned result. C is the maximum absolute coordinate difference. For each anchor, compute a gcd and update an ordered map for every later point.

## Walk through a test

[0,0], [1,1], and [-2,-2] are collinear, including the opposite directions from the first point.
