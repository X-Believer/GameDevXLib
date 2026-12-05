---
title: "131. 分割回文串"
subtitle: "把字符串切成若干连续回文，列出所有切法。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Palindrome Partitioning","分割回文串","131","palindrome-partitioning","回溯","Backtracking","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/palindrome-partitioning/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

把字符串切成若干连续回文，列出所有切法。

[力扣原题与用例](https://leetcode.cn/problems/palindrome-partitioning/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

从当前下标尝试各段结尾，只有该片段是回文才推进递归。一张区间回文表可复用子区间判断，剩余为空时提交当前切分。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    vector<vector<string>> partition(string s) {
        int n = s.size();
        vector<vector<bool>> pal(n, vector<bool>(n));
        for (int left = n - 1; left >= 0; --left) {
            for (int right = left; right < n; ++right)
                pal[left][right] = s[left] == s[right] &&
                                   (right - left <= 1 || pal[left + 1][right - 1]);
        }
        vector<string> path;
        vector<vector<string>> answers;
        auto split = [&](auto&& self, int left) -> void {
            if (left == n) {
                answers.push_back(path);
                return;
            }
            for (int end = left; end < n; ++end) {
                if (!pal[left][end]) continue;
                path.push_back(s.substr(left, end - left + 1));
                self(self, end + 1);
                path.pop_back();
            }
        };
        split(split, 0);
        return answers;
    }
};
```
