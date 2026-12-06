---
title: "205. Isomorphic Strings"
subtitle: "Check whether character substitution gives a bijection between two strings."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Isomorphic Strings","同构字符串","205","isomorphic-strings","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/isomorphic-strings/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Check whether character substitution gives a bijection between two strings.

[LeetCode problem statement](https://leetcode.com/problems/isomorphic-strings/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

A forward map alone permits two source characters to share one destination. Track the reverse constraint too, or compare the last-seen positions of both characters at each index.

## C++ implementation

```cpp
class Solution {
public:
    bool isIsomorphic(string s, string t) {
        if (s.size() != t.size()) return false;
        array<size_t,256> seenS{}, seenT{};
        for (size_t i = 0; i < s.size(); ++i) {
            const auto a = static_cast<unsigned char>(s[i]), b = static_cast<unsigned char>(t[i]);
            // Matched characters must share the same prior position, including the unseen case.
            if (seenS[a] != seenT[b]) return false;
            seenS[a] = seenT[b] = i+1;
        }
        return true;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

egg and add share an occurrence pattern. ab and aa cannot map bijectively.
