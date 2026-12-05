---
title: "84. 柱状图中最大的矩形"
subtitle: "求直方图中能覆盖连续柱子的最大矩形面积。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Largest Rectangle in Histogram","柱状图中最大的矩形","84","largest-rectangle-in-histogram","栈","Stacks","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/largest-rectangle-in-histogram/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/largest-rectangle-in-histogram.cpp"}]
---

## 题意

求直方图中能覆盖连续柱子的最大矩形面积。

[力扣原题与用例](https://leetcode.cn/problems/largest-rectangle-in-histogram/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

单调栈延迟结算仍可能向右延展的高度。遇到更矮柱子时得到被弹出高度的右边界，栈里的前一项给出左边界，末尾再清完剩余项。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/largest-rectangle-in-histogram.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
