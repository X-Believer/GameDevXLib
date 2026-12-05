---
title: "151. 反转字符串中的单词"
subtitle: "调换字符串中单词的顺序，并去掉多余空格。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Words in a String","反转字符串中的单词","151","reverse-words-in-a-string","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/reverse-words-in-a-string/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

调换字符串中单词的顺序，并去掉多余空格。

[力扣原题与用例](https://leetcode.cn/problems/reverse-words-in-a-string/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

可以先反转全部字符，再反转每个单词，使词内顺序恢复而词间顺序翻转。最后只保留相邻词间一个空格。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    string reverseWords(string s) {
        reverse(s.begin(), s.end());
        size_t write = 0, read = 0;
        while (read < s.size()) {
            while (read < s.size() && s[read] == ' ') ++read;
            if (read == s.size()) break;
            size_t start = read;
            while (read < s.size() && s[read] != ' ') ++read;
            reverse(s.begin() + start, s.begin() + read);
            if (write) s[write++] = ' ';
            while (start < read) s[write++] = s[start++];
        }
        s.resize(write);
        return s;
    }
};
```
