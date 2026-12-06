---
title: "108. 将有序数组转换为二叉搜索树"
subtitle: "把升序数组变成一棵高度平衡的二叉搜索树。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Convert Sorted Array to Binary Search Tree","将有序数组转换为二叉搜索树","108","convert-sorted-array-to-binary-search-tree","二叉树","Binary trees","分治","Divide and conquer","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把升序数组变成一棵高度平衡的二叉搜索树。

[力扣原题与用例](https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

选中点为根，分别递归处理左右半段。中点附近切分让两个区间大小最多差一，用区间参数可以省掉数组拷贝。

## C++ 实现

```cpp
class Solution {
public:
    TreeNode* sortedArrayToBST(vector<int>& nums) {
        auto build = [&](auto&& self, size_t begin, size_t end) -> TreeNode* {
            if (begin == end) return nullptr;
            const size_t mid = begin + (end - begin) / 2;
            // 中点左右的元素数最多差一，且一侧全小、另一侧全大。
            return new TreeNode(nums[mid], self(self,begin,mid), self(self,mid + 1,end));
        };
        return build(build, 0, nums.size());
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(log n)**，返回结果的空间另计。

## 用例走读

[-3,0,5] 以 0 为根，左右各有一节。
