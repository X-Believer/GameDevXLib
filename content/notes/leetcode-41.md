---
title: "41. 缺失的第一个正数"
subtitle: "在线性时间和额外常量空间下，找最小的缺失正整数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["First Missing Positive","缺失的第一个正数","41","first-missing-positive","普通数组","Arrays","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/first-missing-positive/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

在线性时间和额外常量空间下，找最小的缺失正整数。

[力扣原题与用例](https://leetcode.cn/problems/first-missing-positive/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

长度 n 限定答案在 1 至 n+1。用数组本身当编号表，把合法值 x 放到 x−1；重复值已在目标位时必须停交换，再找第一个位置和值不符的下标。

## C++ 实现

```cpp
class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        const int n = nums.size();
        for (int i = 0; i < n; ++i) {
            while (nums[i] >= 1 && nums[i] <= n) {
                const int home = nums[i] - 1;
                // 如果目标槽已经是同一个值，再交换也不会产生进展。
                if (nums[home] == nums[i]) break;
                swap(nums[i], nums[home]);
            }
        }
        // 长度为 n 的数组最多容纳 1 到 n。全都齐全时第一个缺失数是 n+1。
        for (int i = 0; i < n; ++i) if (nums[i] != i + 1) return i + 1;
        return n + 1;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,1,-1] 中重复的 1 要停止交换，最终返回缺失的 2。
