---
title: "84. Largest Rectangle in Histogram"
subtitle: "Find the maximum rectangle under a histogram."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Largest Rectangle in Histogram","柱状图中最大的矩形","84","largest-rectangle-in-histogram","栈","Stacks","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/largest-rectangle-in-histogram/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/largest-rectangle-in-histogram.cpp"}]
---

## Problem

Find the maximum rectangle under a histogram.

[LeetCode problem statement](https://leetcode.com/problems/largest-rectangle-in-histogram/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

A monotone stack delays heights that may still extend right. A shorter bar closes their right boundary, while the previous surviving stack item supplies the left boundary. Flush pending bars at the end.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/largest-rectangle-in-histogram.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(n)

class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        vector<int> stk = {-1};
        int result = 0;
        for (int i = 0; i <= size(heights); ++i) {
            while (stk.back() != -1 && (i == size(heights) || heights[stk.back()] >= heights[i])) {
                int last = stk.back(); stk.pop_back();
                result = max(result, heights[last] * ((i - 1) - stk.back()));
            }
            stk.emplace_back(i);
        }
        return result;
    }
};
```
