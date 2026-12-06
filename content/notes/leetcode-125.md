---
title: "125. 验证回文串"
subtitle: "忽略大小写和非字母数字后，检查字符串是否为回文。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Valid Palindrome","验证回文串","125","valid-palindrome","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/valid-palindrome/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

忽略大小写和非字母数字后，检查字符串是否为回文。

[力扣原题与用例](https://leetcode.cn/problems/valid-palindrome/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

双指针各自跳过不参与比较的字符，只比较规整后的有效字符。跳过后要重新检查指针是否交错，避免全是标点时越界。

## C++ 实现

```cpp
class Solution {
public:
    bool isPalindrome(string s) {
        size_t begin = 0, end = s.size();
        while (begin < end) {
            // 使用 unsigned char 调用字符分类函数，end 始终是尚未处理区间的右开边界。
            while (begin < end && !isalnum(static_cast<unsigned char>(s[begin]))) ++begin;
            while (begin < end && !isalnum(static_cast<unsigned char>(s[end - 1]))) --end;
            if (begin >= end) break;
            if (tolower(static_cast<unsigned char>(s[begin])) !=
                tolower(static_cast<unsigned char>(s[end - 1]))) return false;
            if (end - begin <= 1) break;
            ++begin;
            --end;
        }
        return true;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

只含逗号和空格的字符串过滤后为空，判为回文。0P 则不是。
