---
title: "12. Integer to Roman"
subtitle: "Represent a positive integer in Roman numerals."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Integer to Roman","整数转罗马数字","12","integer-to-roman","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/integer-to-roman/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Represent a positive integer in Roman numerals.

[LeetCode problem statement](https://leetcode.com/problems/integer-to-roman/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Order the symbols by value and include subtractive pairs such as CM and IV. Repeatedly emit the largest symbol whose value fits the remaining amount.

## C++ implementation

```cpp
class Solution {
public:
    string intToRoman(int num) {
        // Treat subtractive forms as whole tokens so 9 becomes IX.
        const pair<int, string_view> symbols[] = {
            {1000,"M"}, {900,"CM"}, {500,"D"}, {400,"CD"}, {100,"C"}, {90,"XC"},
            {50,"L"}, {40,"XL"}, {10,"X"}, {9,"IX"}, {5,"V"}, {4,"IV"}, {1,"I"}
        };
        string answer;
        for (const auto& [value, text] : symbols) {
            // Once a denomination no longer fits, the smaller ones handle the remainder.
            while (value <= num) {
                answer += text;
                num -= value;
            }
        }
        return answer;
    }
};
```

Time **O(L)**. Auxiliary space **O(1)**, excluding the returned result. L is the Roman representation length.

## Walk through a test

Decompose 944 as 900, 40, and 4 to get CMXLIV.
