---
title: "202. 快乐数"
subtitle: "反复把每位数字平方后相加，判断最终能否到 1。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Happy Number","快乐数","202","happy-number","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/happy-number/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

反复把每位数字平方后相加，判断最终能否到 1。

[力扣原题与用例](https://leetcode.cn/problems/happy-number/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把每个整数到下一值看成一条确定的边。出现重复且没到 1 就会循环，可用已访问集合记录，也可用快慢指针检测。

## C++ 实现

```cpp
class Solution {
    static int next(int n) {
        int sum = 0;
        while (n) {
            const int digit = n%10;
            sum += digit*digit;
            n /= 10;
        }
        return sum;
    }
public:
    bool isHappy(int n) {
        int slow = n, fast = n;
        // 平方和给每个数字唯一后继。这条路径要么进入 1，要么进入其它环。
        do {
            slow = next(slow);
            fast = next(next(fast));
        } while (slow != fast);
        return slow == 1;
    }
};
```

时间复杂度为 **O(log(n+1))**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

19 的迭代最终到达 1，2 则进入另一个环。
