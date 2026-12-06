---
title: "84. 柱状图中最大的矩形"
subtitle: "求直方图中能覆盖连续柱子的最大矩形面积。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Largest Rectangle in Histogram","柱状图中最大的矩形","84","largest-rectangle-in-histogram","栈","Stacks","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/largest-rectangle-in-histogram/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

求直方图中能覆盖连续柱子的最大矩形面积。

[力扣原题与用例](https://leetcode.cn/problems/largest-rectangle-in-histogram/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

栈中记录高度和这个高度能够向左延伸的最早下标。遇到更矮的柱子时，可以结算所有高于它的栈顶项，因为这些高度无法再向右通过当前位置。新高度接过被弹出的最早下标，最后放一个高度为零的哨兵，让仍在等待的柱子有机会结算。

## C++ 实现

```cpp
class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        vector<pair<int, int>> active;
        const int n = heights.size();
        int best = 0;
        for (int i = 0; i <= n; ++i) {
            const int height = i == n ? 0 : heights[i];
            int start = i;
            // 矮柱确定栈顶高度不能再向右延展，可以结算从其最早起点一直到 i 前的宽度。
            while (!active.empty() && active.back().second > height) {
                auto [left, level] = active.back();
                active.pop_back();
                best = max(best, (i - left) * level);
                start = left;
            }
            // 新高度更低时，它可以接管刚弹出的柱子占据的左侧范围。
            if (active.empty() || active.back().second < height) active.emplace_back(start, height);
        }
        return best;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[2,1,5,6,2,3] 在读到后面的 2 时结算高度 5，宽度为 2，最大面积 10。
