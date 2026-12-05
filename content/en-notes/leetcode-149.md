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

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int maxPoints(vector<vector<int>>& points) {
        int best = 1;
        for (int i = 0; i < points.size(); ++i) {
            map<pair<int, int>, int> count;
            for (int j = i + 1; j < points.size(); ++j) {
                int dx = points[j][0] - points[i][0];
                int dy = points[j][1] - points[i][1];
                int divisor = gcd(abs(dx), abs(dy));
                dx /= divisor;
                dy /= divisor;
                // Opposite displacement vectors describe the same line.
                if (dx < 0 || (dx == 0 && dy < 0)) {
                    dx = -dx;
                    dy = -dy;
                }
                best = max(best, 1 + ++count[{dx, dy}]);
            }
        }
        return best;
    }
};
```
