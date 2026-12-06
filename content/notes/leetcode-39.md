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

```cpp
class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> result;
        vector<int> path;
        auto visit = [&](auto&& self, int from, int remainder) -> void {
            if (remainder == 0) {
                result.push_back(path);
                return;
            }
            for (int i = from; i < static_cast<int>(candidates.size()); ++i) {
                const int value = candidates[i];
                // 已排序，当前值超额后，更大的候选也无法填入。
                if (value > remainder) break;
                path.push_back(value);
                // 从 i 继续允许复用，同时排除同一组合的不同排列。
                self(self, i, remainder - value);
                path.pop_back();
            }
        };
        visit(visit, 0, target);
        return result;
    }
};
```

时间复杂度为 **O(s log s + V + dR)**，额外空间为 **O(d + log s)**，返回结果的空间另计。 s 是候选数量，V 是递归访问的节点数，d 是最大路径深度，R 是输出组合数。复制一组最多需要 d 步。

## 用例走读

[2,3,6,7] 在目标 7 下应生成 [2,2,3] 和 [7]。
