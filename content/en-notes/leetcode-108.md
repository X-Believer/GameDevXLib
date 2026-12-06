---
title: "108. Convert Sorted Array to Binary Search Tree"
subtitle: "Build a height-balanced BST from a sorted array."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Convert Sorted Array to Binary Search Tree","将有序数组转换为二叉搜索树","108","convert-sorted-array-to-binary-search-tree","二叉树","Binary trees","分治","Divide and conquer","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Build a height-balanced BST from a sorted array.

[LeetCode problem statement](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Choose the middle element as root and recurse on the two halves. The range sizes differ by at most one, and index ranges avoid allocating subarrays.

## C++ implementation

```cpp
class Solution {
public:
    TreeNode* sortedArrayToBST(vector<int>& nums) {
        auto build = [&](auto&& self, size_t begin, size_t end) -> TreeNode* {
            if (begin == end) return nullptr;
            const size_t mid = begin + (end - begin) / 2;
            // The midpoint leaves nearly equal sides and keeps smaller keys on the left.
            return new TreeNode(nums[mid], self(self,begin,mid), self(self,mid + 1,end));
        };
        return build(build, 0, nums.size());
    }
};
```

Time **O(n)**. Auxiliary space **O(log n)**, excluding the returned result.

## Walk through a test

[-3,0,5] gives root 0 and one node on each side.
