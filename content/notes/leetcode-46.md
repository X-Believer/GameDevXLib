---
title: "46. 全排列"
subtitle: "枚举一组互不相同数字的所有排列。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Permutations","全排列","46","permutations","回溯","Backtracking","回溯","Backtracking","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/permutations/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

枚举一组互不相同数字的所有排列。

[力扣原题与用例](https://leetcode.cn/problems/permutations/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把尚未使用的候选交换到当前位置，递归填后面的位置，再交换回来。还原现场使同一数组能服务于相邻的递归分支。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> result;
        auto visit = [&](auto&& self, size_t slot) -> void {
            if (slot == nums.size()) {
                result.push_back(nums);
                return;
            }
            // slot 前面的前缀已经固定，候选只来自未使用的后缀。
            for (size_t i = slot; i < nums.size(); ++i) {
                swap(nums[slot], nums[i]);
                self(self, slot + 1);
                // 恢复进入分支前的后缀，再尝试同层下一个候选。
                swap(nums[slot], nums[i]);
            }
        };
        visit(visit, 0);
        return result;
    }
};
```

时间复杂度为 **O(n·n!)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

对 [1,2,3] 得到六个不同排列，函数结束时输入仍是 [1,2,3]。
