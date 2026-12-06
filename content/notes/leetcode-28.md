---
title: "28. 找出字符串中第一个匹配项的下标"
subtitle: "求模式串在文本中第一次完整出现的位置。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find the Index of the First Occurrence in a String","找出字符串中第一个匹配项的下标","28","find-the-index-of-the-first-occurrence-in-a-string","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求模式串在文本中第一次完整出现的位置。

[力扣原题与用例](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

KMP 预先计算模式各前缀的回退长度。匹配失败时移动模式内的位置，文本指针不必倒退，从而避免重复检查已经匹配的前缀。

## C++ 实现

```cpp
class Solution {
public:
    int strStr(string text, string pattern) {
        if (pattern.empty()) return 0;
        vector<size_t> border(pattern.size());
        auto extend = [&](size_t matched, char ch) {
            // 失败时保留已匹配部分的最长可用前后缀，当前待比较字符保持不变。
            while (matched && ch != pattern[matched]) matched = border[matched - 1];
            return matched + (ch == pattern[matched]);
        };
        for (size_t i = 1; i < pattern.size(); ++i) border[i] = extend(border[i - 1], pattern[i]);
        size_t matched = 0;
        for (size_t i = 0; i < text.size(); ++i) {
            // 扫描文本与求前缀表共享同一套回退规则。
            matched = extend(matched, text[i]);
            if (matched == pattern.size()) return static_cast<int>(i + 1 - matched);
        }
        return -1;
    }
};
```

时间复杂度为 **O(n+m)**，额外空间为 **O(m)**，返回结果的空间另计。

## 用例走读

在 ababac 中找 abac，初次匹配失败后应复用重叠字符，命中下标 2。
