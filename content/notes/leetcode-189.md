---
title: "189. 轮转数组"
subtitle: "把数组循环右移 k 位。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Rotate Array","轮转数组","189","rotate-array","普通数组","Arrays","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/rotate-array/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把数组循环右移 k 位。

[力扣原题与用例](https://leetcode.cn/problems/rotate-array/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用 k 对长度取余消去整圈。可以全反转后分别反转前 k 项与其余项，也可沿置换环搬运，关键是别覆盖尚未移走的值。

## C++ 实现

```cpp
class Solution {
public:
    void rotate(vector<int>& nums, int k) {
        if (nums.empty()) return;
        const size_t shift = k % nums.size();
        if (!shift) return;
        // 先把末尾 shift 项搬到前面。整段反转会倒置两部分的内部顺序。
        reverse(nums.begin(),nums.end());
        reverse(nums.begin(),nums.begin()+shift);
        reverse(nums.begin()+shift,nums.end());
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,2,3,4,5] 右转 7 次等价于右转 2 次，得到 [4,5,1,2,3]。
