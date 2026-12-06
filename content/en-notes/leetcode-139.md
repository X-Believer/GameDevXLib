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
            // Extend only reachable boundaries. String views avoid copying each candidate, though hashing still reads it.
            const size_t maxLength = min(limit,input.size()-i);
            for (size_t len = 1; len <= maxLength; ++len)
                if (tokens.count(input.substr(i,len))) reachable[i+len] = true;
        }
        return reachable.back();
    }
};
```

Time **O(D+nL²) expected**. Auxiliary space **O(n+k)**, excluding the returned result. D is the total dictionary length, k the number of words, n the input string length, and L the longest dictionary word.

## Walk through a test

With only leet and code, leetcode splits successfully and leetcodez leaves a trailing unmatched character.
