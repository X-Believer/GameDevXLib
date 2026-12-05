---
title: "39. 组合总和"
subtitle: "从候选正整数中重复选取，列出所有和为目标的不重复组合。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Combination Sum","组合总和","39","combination-sum","回溯","Backtracking","回溯","Backtracking","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/combination-sum/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

从候选正整数中重复选取，列出所有和为目标的不重复组合。

[力扣原题与用例](https://leetcode.cn/problems/combination-sum/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

递归保留起始候选下标，让当前选项可再次使用，并要求后续下标不回退。候选排序后，下一数超过剩余金额即可结束这一层。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& values, int target) {
        sort(values.begin(), values.end());
        vector<vector<int>> answers;
        vector<int> path;
        auto search = [&](auto&& self, int first, int remaining) -> void {
            if (remaining == 0) {
                answers.push_back(path);
                return;
            }
            for (int i = first; i < values.size() && values[i] <= remaining; ++i) {
                path.push_back(values[i]);
                self(self, i, remaining - values[i]);
                path.pop_back();
            }
        };
        search(search, 0, target);
        return answers;
    }
};
```
