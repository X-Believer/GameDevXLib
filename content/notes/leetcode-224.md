---
title: "224. 基本计算器"
subtitle: "求值由整数、加减和括号组成的表达式。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Basic Calculator","基本计算器","224","basic-calculator","栈","Stacks","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/basic-calculator/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求值由整数、加减和括号组成的表达式。

[力扣原题与用例](https://leetcode.cn/problems/basic-calculator/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把括号看成传给外层加减法的一整个操作数。进入括号时，把已经累计的外层值和即将应用的正负号压栈，内层从零开始。遇到右括号后，用保存的符号将内层总值合回外层。这个状态同时能处理表达式开头和左括号之后的一元负号。

## C++ 实现

```cpp
class Solution {
public:
    int calculate(string s) {
        long long value = 0;
        int sign = 1;
        vector<pair<long long,int>> frames;
        for (size_t i = 0; i < s.size();) {
            const char ch = s[i++];
            if (ch == '+' || ch == '-') sign = ch == '+' ? 1 : -1;
            else if (ch == '(') {
                // 括号内部重新从零累计，保留它作为整体怎样并入外层。
                frames.emplace_back(value,sign);
                value = 0;
                sign = 1;
            } else if (ch == ')') {
                const auto [outer,multiplier] = frames.back();
                frames.pop_back();
                value = outer + multiplier * value;
            } else if (isdigit(static_cast<unsigned char>(ch))) {
                long long number = ch-'0';
                while (i < s.size() && isdigit(static_cast<unsigned char>(s[i])))
                    number = 10*number + (s[i++]-'0');
                value += sign * number;
            }
        }
        // 题目的合法输入无需对未闭合括号或连续运算符另外纠错。
        return static_cast<int>(value);
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(d)**，返回结果的空间另计。 d 为括号最大嵌套深度。

## 用例走读

-(2-(3+4)) 会先求得内层 7，再由两层括号依次得到 -5 和 5。
