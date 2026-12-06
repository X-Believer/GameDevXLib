---
title: "201. 数字范围按位与"
subtitle: "求闭区间中所有整数按位与的结果。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Bitwise AND of Numbers Range","数字范围按位与","201","bitwise-and-of-numbers-range","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/bitwise-and-of-numbers-range/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求闭区间中所有整数按位与的结果。

[力扣原题与用例](https://leetcode.cn/problems/bitwise-and-of-numbers-range/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

令右端点不断清掉最低的一个 1。右端仍高于左端时，它的最低置位会在区间内某个值上变成 0，不能留在最终按位与里。循环停下后，剩下的位正是整段共享的高位前缀。

## C++ 实现

```cpp
class Solution {
public:
    int rangeBitwiseAnd(int left, int right) {
        // 右端仍高于左端时，向下清掉最低的置位，逐步缩到整段共享的高位前缀。
        while (right > left) right &= right - 1;
        // 清完所有跨过左边界的低位后，剩下的是区间两端共享的高位。
        return right;
    }
};
```

时间复杂度为 **O(b)**，额外空间为 **O(1)**，返回结果的空间另计。 b 为整数的位宽。每轮至少清除一位。

## 用例走读

[5,7] 只有高位 100 在所有项中保持为 1，应得到 4。
