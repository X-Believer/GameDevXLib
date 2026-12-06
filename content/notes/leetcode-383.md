---
title: "383. 赎金信"
subtitle: "判断第一串的每个字母能否从第二串中各取一次。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Ransom Note","赎金信","383","ransom-note","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/ransom-note/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断第一串的每个字母能否从第二串中各取一次。

[力扣原题与用例](https://leetcode.cn/problems/ransom-note/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

统计可用字母数量，按需求逐个扣减。出现负数便说明库存不足。

## C++ 实现

```cpp
class Solution {
public:
    bool canConstruct(string ransomNote, string magazine) {
        array<int,26> stock{};
        for (char ch : magazine) ++stock[ch-'a'];
        // 字母引用按份计。某一位库存刚变成负数时，该次需求无法满足。
        for (char ch : ransomNote) if (--stock[ch-'a'] < 0) return false;
        return true;
    }
};
```

时间复杂度为 **O(n+m)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

aab 不能从 ab 取出，因为第二次取 a 时库存不足。
