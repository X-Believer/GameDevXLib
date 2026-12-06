---
title: "438. Find All Anagrams in a String"
subtitle: "Find starting positions of all anagram windows of a pattern."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find All Anagrams in a String","找到字符串中所有字母异位词","438","find-all-anagrams-in-a-string","滑动窗口","Sliding window","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/find-all-anagrams-in-a-string/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find starting positions of all anagram windows of a pattern.

[LeetCode problem statement](https://leetcode.com/problems/find-all-anagrams-in-a-string/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Use a fixed-length window and update character counts for the entering and leaving letters.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> findAnagrams(string s, string p) {
        const size_t width = p.size();
        array<int,26> delta{};
        int differing = 0;
        auto adjust = [&](char ch,int change) {
            int& count = delta[ch-'a'];
            if (count) --differing;
            count += change;
            if (count) ++differing;
        };
        for (char ch : p) adjust(ch,-1);
        vector<int> starts;
        for (size_t i = 0; i < s.size(); ++i) {
            adjust(s[i],1);
            if (i >= width) adjust(s[i-width],-1);
            // Track the number of nonzero differences so each slide avoids rescanning all letters.
            if (i+1 >= width && !differing) starts.push_back(i+1-width);
        }
        return starts;
    }
};
```

Time **O(n+m)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

All three two-letter windows in abab are anagrams of ab, starting at 0,1,2.
