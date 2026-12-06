---
title: "84. Largest Rectangle in Histogram"
subtitle: "Find the maximum rectangle under a histogram."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Largest Rectangle in Histogram","柱状图中最大的矩形","84","largest-rectangle-in-histogram","栈","Stacks","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/largest-rectangle-in-histogram/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find the maximum rectangle under a histogram.

[LeetCode problem statement](https://leetcode.com/problems/largest-rectangle-in-histogram/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Store each active height alongside its earliest reachable index. A shorter bar closes all higher entries, giving them their right boundary. The new height inherits the earliest popped start. A virtual zero at the end settles the remaining entries.

## C++ implementation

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
            // A shorter bar ends the top height's range. Measure from its saved start up to i.
            while (!active.empty() && active.back().second > height) {
                auto [left, level] = active.back();
                active.pop_back();
                best = max(best, (i - left) * level);
                start = left;
            }
            // The lower height can inherit the popped bars' earlier start.
            if (active.empty() || active.back().second < height) active.emplace_back(start, height);
        }
        return best;
    }
};
```

Time **O(n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

For [2,1,5,6,2,3], the later 2 closes the rectangle of height 5 and width 2, giving area 10.
