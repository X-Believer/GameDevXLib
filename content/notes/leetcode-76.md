---
title: "76. 最小覆盖子串"
subtitle: "找包含目标串所有字符及其次数的最短连续窗口。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Window Substring","最小覆盖子串","76","minimum-window-substring","子串","Substrings","滑动窗口","Sliding window","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/minimum-window-substring/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

找包含目标串所有字符及其次数的最短连续窗口。

[力扣原题与用例](https://leetcode.cn/problems/minimum-window-substring/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

先扩展右端直到满足每种字符的需求，再收缩左端找最短可行段。看的是次数而非字符种类，仅检查不同字符是否出现会漏掉重复需求。

## C++ 实现

```cpp
class Solution {
public:
    string minWindow(string s, string t) {
        if (t.empty()) return {};
        array<int, 256> deficit{};
        for (unsigned char ch : t) ++deficit[ch];
        size_t missing = t.size(), left = 0, start = 0, length = s.size() + 1;
        for (size_t right = 0; right < s.size(); ++right) {
            // deficit 可以为负，表示窗口正好还保有额外的同类字符。
            if (deficit[static_cast<unsigned char>(s[right])]-- > 0) --missing;
            while (!missing) {
                if (right - left + 1 < length) {
                    start = left;
                    length = right - left + 1;
                }
                // 舍掉多余字符无需补回。移除必需项才会令窗口失效。
                if (++deficit[static_cast<unsigned char>(s[left++])] > 0) ++missing;
            }
        }
        return length <= s.size() ? s.substr(start, length) : "";
    }
};
```

时间复杂度为 **O(n+m)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

从 ABAAC 中找包含两次 A 和一次 C 的最短串，答案为 AAC。
