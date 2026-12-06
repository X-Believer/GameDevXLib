---
title: "136. 只出现一次的数字"
subtitle: "其他数字都出现两次，找只出现一次的那个值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Single Number","只出现一次的数字","136","single-number","技巧","Techniques","位运算","Bit manipulation","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/single-number/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

其他数字都出现两次，找只出现一次的那个值。

[力扣原题与用例](https://leetcode.cn/problems/single-number/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

异或具有交换律并使相同值两两抵消。把所有数字折叠在一起，最后剩下的就是没有搭档的值。

## C++ 实现

```cpp
class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int remaining = 0;
        // 异或可交换，顺序任意。相同值异或为零，成对数字会全部抵消。
        for (int value : nums) remaining ^= value;
        return remaining;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[8,-4,8] 中的两个 8 抵消，留下负数 -4。
