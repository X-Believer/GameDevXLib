---
title: "5. 最长回文子串"
subtitle: "返回字符串中最长的连续回文。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Palindromic Substring","最长回文子串","5","longest-palindromic-substring","多维动态规划","Multidimensional DP","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/longest-palindromic-substring/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

返回字符串中最长的连续回文。

[力扣原题与用例](https://leetcode.cn/problems/longest-palindromic-substring/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把每个字符以及相邻字符之间的空隙都当作中心，然后向两侧比较。像 cbbd 这样的字符串只在空隙处能扩出偶数长度的回文。一次扩展结束时，两个指针刚好停在回文外侧，因此起点是左边界加一，长度是右边界减左边界再减一。

## C++ 实现

```cpp
class Solution {
public:
    string longestPalindrome(string s) {
        const int n = s.size();
        int start = 0;
        int bestLength = 0;
        auto expand = [&](int left, int right) {
            // left 和 right 指向这轮待比较的新字符，越界或不相等时结束。
            while (left >= 0 && right < n && s[left] == s[right]) {
                --left;
                ++right;
            }
            // 两端都停在回文区间外，开区间 (left,right) 中恰有 right-left-1 个字符。
            const int length = right - left - 1;
            if (length > bestLength) {
                bestLength = length;
                start = left + 1;
            }
        };
        for (int i = 0; i < n; ++i) {
            expand(i, i);        // 奇数长度以一个字符为中心。
            expand(i, i + 1);    // 偶数长度以两字符之间为中心。
        }
        return s.substr(start, bestLength);
    }
};
```

时间复杂度为 **O(n²)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

在 cbbd 中最长回文是 bb，中心落在两个 b 之间。
