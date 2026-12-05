---
title: "58. 最后一个单词的长度"
subtitle: "求字符串末尾最后一个单词的字符数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Length of Last Word","最后一个单词的长度","58","length-of-last-word","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/length-of-last-word/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/length-of-last-word.cpp"}]
---

## 题意

求字符串末尾最后一个单词的字符数。

[力扣原题与用例](https://leetcode.cn/problems/length-of-last-word/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

逆向跳过末尾的空格，再数到下一个空格或字符串开端。这样只访问和答案相关的后缀。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/length-of-last-word.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int lengthOfLastWord(string s) {
        const auto is_space = [](const char c) { return isspace(c); };
        const auto it = find_if_not(s.rbegin(), s.rend(), is_space);
        const auto jt = find_if(it, s.rend(), is_space);
        return distance(it, jt);
    }
};
```
