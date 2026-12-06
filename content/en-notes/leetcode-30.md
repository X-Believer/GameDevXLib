---
title: "30. Substring with Concatenation of All Words"
subtitle: "Find starting positions where equal-length words occur adjacent to one another with the required multiplicities."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Substring with Concatenation of All Words","串联所有单词的子串","30","substring-with-concatenation-of-all-words","滑动窗口","Sliding window","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/substring-with-concatenation-of-all-words/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find starting positions where equal-length words occur adjacent to one another with the required multiplicities.

[LeetCode problem statement](https://leetcode.com/problems/substring-with-concatenation-of-all-words/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Run a word-sized sliding window for each offset modulo word length. Reset on unknown words, shrink when a word exceeds its quota, and record windows containing the required number of words.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> findSubstring(string s, vector<string>& words) {
        const int width = words.front().size(), count = words.size(), n = s.size();
        const string_view text(s);
        unordered_map<string_view, int> required;
        for (const auto& word : words) ++required[word];

        vector<int> starts;
        // Group starts by their offset modulo the word width, then advance one word per step.
        for (int offset = 0; offset < width && offset + width * count <= n; ++offset) {
            unordered_map<string_view, int> used;
            int left = offset, size = 0;
            for (int right = offset; right + width <= n; right += width) {
                const auto word = text.substr(right, width);
                const auto need = required.find(word);
                if (need == required.end()) {
                    used.clear();
                    left = right + width;
                    size = 0;
                    continue;
                }
                ++used[word];
                ++size;
                // Only the new word can exceed its quota. Shrink until it fits again.
                while (used[word] > need->second) {
                    --used[text.substr(left, width)];
                    left += width;
                    --size;
                }
                if (size == count) starts.push_back(left);
            }
        }
        return starts;
    }
};
```

Time **O((n+k)w) expected**. Auxiliary space **O(k)**, excluding the returned result. n is the text length, k the word count, and w their common width. A view avoids copying, but hashing still reads w characters.

## Walk through a test

Searching foofoofoobar for foo and bar forces earlier foo tokens out. Only index 6 matches.
