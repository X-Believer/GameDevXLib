---
title: "22. 括号生成"
subtitle: "枚举由 n 对括号组成的所有有效序列。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Generate Parentheses","括号生成","22","generate-parentheses","回溯","Backtracking","回溯","Backtracking","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/generate-parentheses/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

枚举由 n 对括号组成的所有有效序列。

[力扣原题与用例](https://leetcode.cn/problems/generate-parentheses/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

在递归中记录还可放多少左括号，以及目前有多少左括号尚未匹配。只有存在未闭合项才可以放右括号；每次决定一个字符，最终每个序列只生成一次。

## C++ 实现

```cpp
class Solution {
public:
    vector<string> generateParenthesis(int n) {
        vector<string> result;
        string path;
        auto build = [&](auto&& self, int openingsLeft, int unmatched) -> void {
            // 两个计数都耗尽时，路径恰好写满了 n 对。
            if (!openingsLeft && !unmatched) {
                result.push_back(path);
                return;
            }
            if (openingsLeft) {
                path.push_back('(');
                self(self, openingsLeft - 1, unmatched + 1);
                path.pop_back();
            }
            // 只闭合已经打开的一层，保证每个前缀都合法。
            if (unmatched) {
                path.push_back(')');
                self(self, openingsLeft, unmatched - 1);
                path.pop_back();
            }
        };
        build(build, n, 0);
        return result;
    }
};
```

时间复杂度为 **O(nCₙ)**，额外空间为 **O(n)**，返回结果的空间另计。 Cₙ 是第 n 个卡塔兰数，也就是合法括号串的个数。

## 用例走读

n 为 2 时只有 (()) 和 ()()。遇到已有两个右括号的非法前缀时，搜索应提前排除。
