---
title: "392. 判断子序列"
subtitle: "判断较短字符串能否通过删除长串中的字符得到。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Is Subsequence","判断子序列","392","is-subsequence","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/is-subsequence/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/is-subsequence.cpp"}]
---

## 题意

判断较短字符串能否通过删除长串中的字符得到。

[力扣原题与用例](https://leetcode.cn/problems/is-subsequence/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

沿长串扫描，每次优先匹配目标的下一个字符。越早放下当前匹配，便留给后续字符更多位置。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/is-subsequence.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

// Greedy solution.
class Solution {
public:
    bool isSubsequence(string s, string t) {
        if (s.empty()) {
            return true;
        }

        int i = 0;
        for (const auto& c : t) {
            if (c == s[i]) {
                ++i;
            }
            if (i == s.length()) {
                break;
            }
        }
        return i == s.length();
    }
};
```
