---
title: "1143. 最长公共子序列"
subtitle: "求两个字符串能共享的最长子序列长度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Common Subsequence","最长公共子序列","1143","longest-common-subsequence","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/longest-common-subsequence/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/longest-common-subsequence.cpp"}]
---

## 题意

求两个字符串能共享的最长子序列长度。

[力扣原题与用例](https://leetcode.cn/problems/longest-common-subsequence/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

对两个前缀做 DP。末字符相同时接在更短前缀答案后，否则试着从任一边删掉末字符。只需保留相邻行。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/longest-common-subsequence.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(m * n)
// Space: O(min(m, n))

class Solution {
public:
    int longestCommonSubsequence(string text1, string text2) {
                if (text1.length() < text2.length()) {
            return longestCommonSubsequence(text2, text1);
        }
        vector<vector<int>> dp(2, vector<int>(text2.length() + 1));
        for (int i = 1; i <= text1.length(); ++i) {
            for (int j = 1; j <= text2.length(); ++j) {
                dp[i % 2][j] = (text1[i - 1] == text2[j - 1])
                               ? dp[(i - 1) % 2][j - 1] + 1
                               : max(dp[(i - 1) % 2][j], dp[i % 2][j - 1]);

            }
        }
        return dp[text1.length() % 2][text2.length()];
    }
};
```
