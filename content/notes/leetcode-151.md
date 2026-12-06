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

```cpp
class Solution {
public:
    string reverseWords(string s) {
        reverse(s.begin(),s.end());
        size_t read = 0, write = 0;
        while (read < s.size()) {
            while (read < s.size() && s[read] == ' ') ++read;
            if (read == s.size()) break;
            size_t start = read;
            while (read < s.size() && s[read] != ' ') ++read;
            // 整串倒过一次，词的顺序已就位。只需恢复单词内部并向前压缩。
            reverse(s.begin()+start,s.begin()+read);
            if (write) s[write++] = ' ';
            while (start < read) s[write++] = s[start++];
        }
        s.resize(write);
        return s;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

带前后空格和中间多个空格的 hello world 应得到 world hello。
