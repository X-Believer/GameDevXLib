---
title: "438. 找到字符串中所有字母异位词"
subtitle: "找出长串中每个能重排成模式串的窗口起点。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find All Anagrams in a String","找到字符串中所有字母异位词","438","find-all-anagrams-in-a-string","滑动窗口","Sliding window","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-all-anagrams-in-a-string/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

找出长串中每个能重排成模式串的窗口起点。

[力扣原题与用例](https://leetcode.cn/problems/find-all-anagrams-in-a-string/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

窗口长度固定。每步移入一个字符并移出一个字符，利用计数差判定字符多重集合是否一致。

## C++ 实现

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
            // 单独维护非零计数，每步不必重扫 26 个字母。
            if (i+1 >= width && !differing) starts.push_back(i+1-width);
        }
        return starts;
    }
};
```

时间复杂度为 **O(n+m)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

abab 中宽度为 2 的三个窗口都是 ab 的异位词，起点为 0、1、2。
