---
title: "242. 有效的字母异位词"
subtitle: "判断两个单词能否通过重排变成彼此。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Valid Anagram","有效的字母异位词","242","valid-anagram","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/valid-anagram/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断两个单词能否通过重排变成彼此。

[力扣原题与用例](https://leetcode.cn/problems/valid-anagram/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

长度不等立即失败。用字母频次数组做差，所有计数归零时两者拥有相同的字符和数量。

## C++ 实现

```cpp
class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;
        array<int,26> difference{};
        for (size_t i = 0; i < s.size(); ++i) {
            // 频次做差保留每个字母净变化，输入顺序不影响结果。
            ++difference[s[i]-'a'];
            --difference[t[i]-'a'];
        }
        return all_of(difference.begin(),difference.end(),[](int n){ return n == 0; });
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

aab 可重排为 aba，却不能重排为 abb，因为 a 的数量不同。
