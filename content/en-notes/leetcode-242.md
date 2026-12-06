---
title: "242. Valid Anagram"
subtitle: "Decide whether two strings are anagrams."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Valid Anagram","有效的字母异位词","242","valid-anagram","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/valid-anagram/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Decide whether two strings are anagrams.

[LeetCode problem statement](https://leetcode.com/problems/valid-anagram/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Reject unequal lengths and subtract letter frequencies. Zero counts show the multisets agree.

## C++ implementation

```cpp
class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;
        array<int,26> difference{};
        for (size_t i = 0; i < s.size(); ++i) {
            // Subtract frequencies so the final difference is independent of input order.
            ++difference[s[i]-'a'];
            --difference[t[i]-'a'];
        }
        return all_of(difference.begin(),difference.end(),[](int n){ return n == 0; });
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

aab rearranges to aba and fails to rearrange to abb, which has a different count of a.
