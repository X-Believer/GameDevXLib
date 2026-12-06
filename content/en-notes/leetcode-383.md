---
title: "383. Ransom Note"
subtitle: "Check whether the first string can be assembled from letters in the second."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Ransom Note","赎金信","383","ransom-note","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/ransom-note/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Check whether the first string can be assembled from letters in the second.

[LeetCode problem statement](https://leetcode.com/problems/ransom-note/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Count the available letters, then spend one per required letter. A negative count signals a shortage.

## C++ implementation

```cpp
class Solution {
public:
    bool canConstruct(string ransomNote, string magazine) {
        array<int,26> stock{};
        for (char ch : magazine) ++stock[ch-'a'];
        // Spend a physical copy per letter. The first negative count signals a shortage.
        for (char ch : ransomNote) if (--stock[ch-'a'] < 0) return false;
        return true;
    }
};
```

Time **O(n+m)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

ab cannot supply aab because the second a exhausts the stock.
