---
title: "58. 最后一个单词的长度"
subtitle: "求字符串末尾最后一个单词的字符数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Length of Last Word","最后一个单词的长度","58","length-of-last-word","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/length-of-last-word/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求字符串末尾最后一个单词的字符数。

[力扣原题与用例](https://leetcode.cn/problems/length-of-last-word/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

逆向跳过末尾的空格，再数到下一个空格或字符串开端。这样只访问和答案相关的后缀。

## C++ 实现

```cpp
class Solution {
public:
    int lengthOfLastWord(string s) {
        size_t end = s.size();
        // 以半开边界表示词尾，先去掉不属于最后一个词的尾随空格。
        while (end && s[end - 1] == ' ') --end;
        size_t begin = end;
        while (begin && s[begin - 1] != ' ') --begin;
        return static_cast<int>(end - begin);
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

字符串结尾带几个空格时，world 的长度仍应为 5。
