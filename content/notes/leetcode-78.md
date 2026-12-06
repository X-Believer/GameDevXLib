---
title: "78. 子集"
subtitle: "枚举一组互异元素的所有子集。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Subsets","子集","78","subsets","回溯","Backtracking","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/subsets/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

枚举一组互异元素的所有子集。

[力扣原题与用例](https://leetcode.cn/problems/subsets/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

每个元素有选或不选两种决定。位掩码可直接编码一份选择，回溯则维护当前路径；空集对应从未选中元素的决定。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        vector<vector<int>> result;
        vector<int> path;
        auto choose = [&](auto&& self, size_t first) -> void {
            // 进入节点时，路径本身就是一个子集。根节点因此会保存空集。
            result.push_back(path);
            for (size_t i = first; i < nums.size(); ++i) {
                path.push_back(nums[i]);
                // 只看更靠后的元素，每个下标集合便恰好有一条生成路径。
                self(self, i + 1);
                path.pop_back();
            }
        };
        choose(choose, 0);
        return result;
    }
};
```

时间复杂度为 **O(n·2ⁿ)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[1,2] 生成空集、两个单元素集合和 {1,2}，共四个。
