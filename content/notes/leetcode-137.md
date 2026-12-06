---
title: "137. 只出现一次的数字 II"
subtitle: "其他数字都出现三次，找只出现一次的那个值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Single Number II","只出现一次的数字 II","137","single-number-ii","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/single-number-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

其他数字都出现三次，找只出现一次的那个值。

[力扣原题与用例](https://leetcode.cn/problems/single-number-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用两个位掩码同时为所有二进制位记账。某一位第一次见到 1 时进 once，第二次移到 twice，第三次从两个掩码清掉。符号位和其他位参与的是同一套按位转移，循环结束直接读取 once。

## C++ 实现

```cpp
class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int once = 0, twice = 0;
        for (int value : nums) {
            // 每一位在 00、01、10 三种状态中循环，只出现一次的位留在 once。
            const int newOnce = (once ^ value) & ~twice;
            // 使用已经更新的 once，确保同一位不会同时记为出现一次和两次。
            twice = (twice ^ value) & ~newOnce;
            once = newOnce;
        }
        return once;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[-7,5,5,5] 中唯一数是 -7，符号位和其他位一样参与计数。
