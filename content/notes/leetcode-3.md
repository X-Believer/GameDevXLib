---
title: "3. 无重复字符的最长子串"
subtitle: "求一个字符串中不含重复字符的最长连续片段的长度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Substring Without Repeating Characters","无重复字符的最长子串","3","longest-substring-without-repeating-characters","滑动窗口","Sliding window","滑动窗口","Sliding window","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/longest-substring-without-repeating-characters/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求一个字符串中不含重复字符的最长连续片段的长度。

[力扣原题与用例](https://leetcode.cn/problems/longest-substring-without-repeating-characters/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

记录字符最后出现的位置，右端遇到重复时把左端推到上次位置之后。左端只能向右，因此已经离开窗口的字符不会把它拉回去。

## C++ 实现

```cpp
class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // after[c] 是 c 上次出现的位置加一，初始为零表示还没遇到。
        array<int, 256> after{};
        int left = 0;
        int best = 0;
        for (int right = 0; right < static_cast<int>(s.size()); ++right) {
            auto byte = static_cast<unsigned char>(s[right]);
            // 上次出现可能已经在窗外。取 max 可防止左端退回。
            left = max(left, after[byte]);
            best = max(best, right - left + 1);
            after[byte] = right + 1;
        }
        return best;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

扫到 abba 末尾的 a 时，左边界不能回到第一个 a 后面。正确的最大长度为 2。
