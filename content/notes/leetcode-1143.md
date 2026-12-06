---
title: "1143. 最长公共子序列"
subtitle: "求两个字符串能共享的最长子序列长度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Common Subsequence","最长公共子序列","1143","longest-common-subsequence","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/longest-common-subsequence/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

求两个字符串能共享的最长子序列长度。

[力扣原题与用例](https://leetcode.cn/problems/longest-common-subsequence/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

对两个前缀做 DP。末字符相同时接在更短前缀答案后，否则试着从任一边删掉末字符。只需保留相邻行。

## C++ 实现

```cpp
class Solution {
public:
    int longestCommonSubsequence(string first, string second) {
        if (first.size() < second.size()) swap(first,second);
        vector<int> lengths(second.size()+1);
        for (char a : first) {
            int diagonal = 0;
            for (size_t i = 1; i <= second.size(); ++i) {
                const int above = lengths[i];
                // 匹配时从上一行左上延伸。不匹配时，在删去两端任意一个字符的结果中取大值。
                lengths[i] = a == second[i-1] ? diagonal+1 : max(above,lengths[i-1]);
                diagonal = above;
            }
        }
        return lengths.back();
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(min(m,n))**，返回结果的空间另计。

## 用例走读

abcde 与 ace 的共同子序列可取 ace，长度为 3。
