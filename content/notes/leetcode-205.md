---
title: "205. 同构字符串"
subtitle: "判断两字符串能否通过一一对应的字符替换变成彼此。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Isomorphic Strings","同构字符串","205","isomorphic-strings","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/isomorphic-strings/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断两字符串能否通过一一对应的字符替换变成彼此。

[力扣原题与用例](https://leetcode.cn/problems/isomorphic-strings/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

一个方向的映射只能保证同一源字符对应同一目标。还须约束逆向唯一性，可以同时记录两侧上次出现的位置并逐位比较。

## C++ 实现

```cpp
class Solution {
public:
    bool isIsomorphic(string s, string t) {
        if (s.size() != t.size()) return false;
        array<size_t,256> seenS{}, seenT{};
        for (size_t i = 0; i < s.size(); ++i) {
            const auto a = static_cast<unsigned char>(s[i]), b = static_cast<unsigned char>(t[i]);
            // 两字符上次出现的位置必须相同，包括过去都没见过的情况。
            if (seenS[a] != seenT[b]) return false;
            seenS[a] = seenT[b] = i+1;
        }
        return true;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

egg 与 add 具有同一重复模式，ab 与 aa 则不能一一对应。
