---
title: "139. 单词拆分"
subtitle: "判断给定字符串能否被字典词恰好切分，词允许复用。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Break","单词拆分","139","word-break","动态规划","Dynamic programming","一维动态规划","1D dynamic programming","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/word-break/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断给定字符串能否被字典词恰好切分，词允许复用。

[力扣原题与用例](https://leetcode.cn/problems/word-break/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把状态放在字符边界，只有能切出的前缀才能继续接一个词。使用最长词长约束尝试范围，特别检查无法覆盖最后几个字符的输入。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string_view> words(wordDict.begin(), wordDict.end());
        size_t longest = 0;
        for (string_view word : words) longest = max(longest, word.size());
        string_view input(s);
        vector<bool> reachable(s.size() + 1);
        reachable[0] = true;
        for (size_t end = 1; end <= input.size(); ++end) {
            for (size_t size = 1; size <= min(longest, end); ++size) {
                if (reachable[end - size] && words.count(input.substr(end - size, size))) {
                    reachable[end] = true;
                    break;
                }
            }
        }
        return reachable.back();
    }
};
```
