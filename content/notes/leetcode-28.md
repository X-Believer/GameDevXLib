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

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    int strStr(string text, string pattern) {
        if (pattern.empty()) return 0;
        vector<int> prefix(pattern.size());
        for (int i = 1, j = 0; i < pattern.size(); ++i) {
            while (j && pattern[i] != pattern[j]) j = prefix[j - 1];
            if (pattern[i] == pattern[j]) ++j;
            prefix[i] = j;
        }
        for (int i = 0, j = 0; i < text.size(); ++i) {
            while (j && text[i] != pattern[j]) j = prefix[j - 1];
            if (text[i] == pattern[j]) ++j;
            if (j == pattern.size()) return i - j + 1;
        }
        return -1;
    }
};
```
