---
title: "392. 判断子序列"
subtitle: "判断较短字符串能否通过删除长串中的字符得到。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Is Subsequence","判断子序列","392","is-subsequence","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/is-subsequence/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断较短字符串能否通过删除长串中的字符得到。

[力扣原题与用例](https://leetcode.cn/problems/is-subsequence/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

沿长串扫描，每次优先匹配目标的下一个字符。越早放下当前匹配，便留给后续字符更多位置。

## C++ 实现

```cpp
class Solution {
public:
    bool isSubsequence(string s, string t) {
        size_t matched = 0;
        for (char ch : t) {
            // 每次拿最早能用的位置，它给余下字符留下最大搜索范围。
            if (matched < s.size() && ch == s[matched]) ++matched;
        }
        return matched == s.size();
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

ace 是 abcde 的子序列，aec 的相对顺序不满足。
