---
title: "202. 快乐数"
subtitle: "反复把每位数字平方后相加，判断最终能否到 1。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Happy Number","快乐数","202","happy-number","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/happy-number/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/happy-number.cpp"}]
---

## 题意

反复把每位数字平方后相加，判断最终能否到 1。

[力扣原题与用例](https://leetcode.cn/problems/happy-number/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把每个整数到下一值看成一条确定的边。出现重复且没到 1 就会循环，可用已访问集合记录，也可用快慢指针检测。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/happy-number.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(k), where k is the steps to be happy number
// Space: O(k)

class Solution {
public:
    bool isHappy(int n) {
        unordered_set<int> visited;
        while (n != 1 && !visited.count(n)) {
            visited.emplace(n);
            n = nextNumber(n);
        }
        return n == 1;
    }

    int nextNumber(int n) {
        int sum = 0;
        while (n) {
            sum += pow(n % 10, 2);
            n /= 10;
        }
        return sum;
    }
};
```
