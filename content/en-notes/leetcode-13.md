---
title: "13. Roman to Integer"
subtitle: "Convert a valid Roman numeral into an integer."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Roman to Integer","罗马数字转整数","13","roman-to-integer","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/roman-to-integer/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Convert a valid Roman numeral into an integer.

[LeetCode problem statement](https://leetcode.com/problems/roman-to-integer/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

A smaller symbol immediately before a larger one contributes negatively, while other symbols contribute positively. This local rule relies on the input being a valid numeral.

## C++ implementation

```cpp
class Solution {
public:
    int romanToInt(string s) {
        const unordered_map<char, int> value{{'I',1},{'V',5},{'X',10},{'L',50},
                                             {'C',100},{'D',500},{'M',1000}};
        int result = 0;
        int right = 0;
        for (auto it = s.rbegin(); it != s.rend(); ++it) {
            const int number = value.at(*it);
            // In valid Roman input, a smaller symbol immediately before a larger one subtracts.
            result += number < right ? -number : number;
            right = number;
        }
        return result;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The subtractive pairs in MCMXCIV contribute 900, 90, and 4. The total is 1994.
