---
title: "66. 加一"
subtitle: "将以十进制数组表示的非负整数加一。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Plus One","加一","66","plus-one","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/plus-one/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

将以十进制数组表示的非负整数加一。

[力扣原题与用例](https://leetcode.cn/problems/plus-one/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

从末尾开始传进位，遇到非 9 即可加一并停止。若每位都变成 0，就在开头补一个 1。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> plusOne(vector<int>& digits) {
        // 只要遇到第一位非 9，进位就会被这一位消耗。
        for (auto it = digits.rbegin(); it != digits.rend(); ++it) {
            if (*it < 9) {
                ++*it;
                return digits;
            }
            *it = 0;
        }
        // 所有位都已变为 0，最高位还需增加一个新的 1。
        digits.insert(digits.begin(), 1);
        return digits;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[9,9] 加一，进位通过所有位置，得到 [1,0,0]。
