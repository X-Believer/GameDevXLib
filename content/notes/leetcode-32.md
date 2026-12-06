---
title: "32. 最长有效括号"
subtitle: "求连续括号子串中最长有效部分的长度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Valid Parentheses","最长有效括号","32","longest-valid-parentheses","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/longest-valid-parentheses/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

求连续括号子串中最长有效部分的长度。

[力扣原题与用例](https://leetcode.cn/problems/longest-valid-parentheses/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

从左到右计数，当右括号过多时丢弃这一段。再对称地从右向左处理左括号过多的段，否则一侧计数可能漏掉有效后缀。

## C++ 实现

```cpp
class Solution {
public:
    int longestValidParentheses(string s) {
        const int n = s.size();
        int best = 0;
        auto scan = [&](int index, int step, char opening) {
            int openCount = 0, closeCount = 0;
            for (; index >= 0 && index < n; index += step) {
                if (s[index] == opening) ++openCount;
                else ++closeCount;
                // 读到多余的闭合符后，跨过该位置的当前片段不可能成立。
                if (closeCount > openCount) openCount = closeCount = 0;
                if (openCount == closeCount) best = max(best, 2 * closeCount);
            }
        };
        scan(0, 1, '(');
        // 反方向把右括号当打开符，补上正向被多余左括号遮住的答案。
        scan(n - 1, -1, ')');
        return best;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

(() 的有效部分在尾部，反向扫描会得到长度 2。
