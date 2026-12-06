---
title: "76. Minimum Window Substring"
subtitle: "Find the shortest window meeting all character multiplicities in a target string."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Window Substring","最小覆盖子串","76","minimum-window-substring","子串","Substrings","滑动窗口","Sliding window","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/minimum-window-substring/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the shortest window meeting all character multiplicities in a target string.

[LeetCode problem statement](https://leetcode.com/problems/minimum-window-substring/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Expand to meet every frequency, then contract the left edge while the window remains valid. Counts matter because merely touching every distinct character can miss repeated requirements.

## C++ implementation

```cpp
class Solution {
public:
    string minWindow(string s, string t) {
        if (t.empty()) return {};
        array<int, 256> deficit{};
        for (unsigned char ch : t) ++deficit[ch];
        size_t missing = t.size(), left = 0, start = 0, length = s.size() + 1;
        for (size_t right = 0; right < s.size(); ++right) {
            // A negative deficit represents spare copies of that character in the window.
            if (deficit[static_cast<unsigned char>(s[right])]-- > 0) --missing;
            while (!missing) {
                if (right - left + 1 < length) {
                    start = left;
                    length = right - left + 1;
                }
                // Removing a spare copy keeps the window valid. Removing a needed one creates a deficit.
                if (++deficit[static_cast<unsigned char>(s[left++])] > 0) ++missing;
            }
        }
        return length <= s.size() ? s.substr(start, length) : "";
    }
};
```

Time **O(n+m)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The shortest window in ABAAC containing two As and one C is AAC.
