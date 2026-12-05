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

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> answers;
        auto place = [&](auto&& self, int position) -> void {
            if (position == nums.size()) {
                answers.push_back(nums);
                return;
            }
            for (int i = position; i < nums.size(); ++i) {
                swap(nums[position], nums[i]);
                self(self, position + 1);
                swap(nums[position], nums[i]);
            }
        };
        place(place, 0);
        return answers;
    }
};
```
