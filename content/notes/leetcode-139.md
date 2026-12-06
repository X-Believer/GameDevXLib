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

```cpp
class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string_view> tokens;
        size_t limit = 0;
        const string_view input(s);
        for (const auto& word : wordDict) {
            tokens.insert(word);
            limit = max(limit,word.size());
        }
        vector<bool> reachable(s.size()+1);
        reachable[0] = true;
        for (size_t i = 0; i < input.size(); ++i) {
            if (!reachable[i]) continue;
            // 只从能切分到的边界开始延伸。哈希查询用 string_view 避免为每个候选拷贝正文。
            const size_t maxLength = min(limit,input.size()-i);
            for (size_t len = 1; len <= maxLength; ++len)
                if (tokens.count(input.substr(i,len))) reachable[i+len] = true;
        }
        return reachable.back();
    }
};
```

时间复杂度为 **O(D+nL²)（平均）**，额外空间为 **O(n+k)**，返回结果的空间另计。 D 为字典词的总字符数，k 为词数，n 为待切分字符串长度，L 为最长字典词长。

## 用例走读

字典只有 leet、code 时，leetcode 可以切分，leetcodez 的最后一位无法覆盖。
