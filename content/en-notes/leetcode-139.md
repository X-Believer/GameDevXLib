---
title: "139. Word Break"
subtitle: "Decide whether a string can be segmented exactly into reusable dictionary words."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Break","单词拆分","139","word-break","动态规划","Dynamic programming","一维动态规划","1D dynamic programming","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/word-break/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Decide whether a string can be segmented exactly into reusable dictionary words.

[LeetCode problem statement](https://leetcode.com/problems/word-break/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Track reachable prefix boundaries and add a word only from a reachable start. Cap candidate lengths by the longest word. A valid early prefix does not guarantee the suffix is covered.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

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
