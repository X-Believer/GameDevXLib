---
title: "17. 电话号码的字母组合"
subtitle: "给定按键数字，列出电话键盘上可能拼出的字母组合。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Letter Combinations of a Phone Number","电话号码的字母组合","17","letter-combinations-of-a-phone-number","回溯","Backtracking","回溯","Backtracking","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/letter-combinations-of-a-phone-number/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

给定按键数字，列出电话键盘上可能拼出的字母组合。

[力扣原题与用例](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

递归状态只有正在填写的下标。同一层的所有分支均从这个按键的字母集合中选一个，后面的槽位交给更深一层覆盖。路径数组预先定长，直到填满才复制一份结果。

## C++ 实现

```cpp
class Solution {
public:
    vector<string> letterCombinations(string digits) {
        if (digits.empty()) return {};
        const array<string_view, 8> keys{"abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};
        vector<string> result;
        string current(digits.size(), ' ');
        auto fill = [&](auto&& self, size_t index) -> void {
            if (index == digits.size()) {
                result.push_back(current);
                return;
            }
            // 这一层仅覆盖当前槽位，后续槽位在各自的递归层重新写入。
            for (char ch : keys[digits[index] - '2']) {
                current[index] = ch;
                self(self, index + 1);
            }
        };
        fill(fill, 0);
        return result;
    }
};
```

时间复杂度为 **O(nd)**，额外空间为 **O(n)**，返回结果的空间另计。 n 是按键数量，d 是生成的组合数。每条结果需要复制 n 个字符。

## 用例走读

79 每一位都对应四个字母，因此有 16 个组合，顺序枚举时第一项是 pw。
