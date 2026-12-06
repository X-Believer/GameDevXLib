---
title: "9. 回文数"
subtitle: "判断整数的十进制数字从左右读是否一致。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Palindrome Number","回文数","9","palindrome-number","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/palindrome-number/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断整数的十进制数字从左右读是否一致。

[力扣原题与用例](https://leetcode.cn/problems/palindrome-number/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

负数以及非零且末位为 0 的数可以先排除。逐位倒转后半段，偶数位直接比较两半，奇数位去掉倒转部分的中位后再比，避免反转整个整数。

## C++ 实现

```cpp
class Solution {
public:
    bool isPalindrome(int x) {
        // 负号和非零整数的末尾零均无法配对。
        if (x < 0 || (x != 0 && x % 10 == 0)) return false;
        int reversed = 0;
        while (x > reversed) {
            reversed = reversed * 10 + x % 10;
            x /= 10;
        }
        // 奇数长度时 reversed 多出原整数的中间一位，整除 10 后再比。
        return x == reversed || x == reversed / 10;
    }
};
```

时间复杂度为 **O(log n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

12321 要略过中间位 3，10 的末尾零则应直接判为 false。
