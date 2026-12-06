---
title: "224. Basic Calculator"
subtitle: "Evaluate an expression with integers, addition, subtraction, and parentheses."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Basic Calculator","基本计算器","224","basic-calculator","栈","Stacks","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/basic-calculator/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Evaluate an expression with integers, addition, subtraction, and parentheses.

[LeetCode problem statement](https://leetcode.com/problems/basic-calculator/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Treat a parenthesized expression as one signed operand. On an opening parenthesis, save the outer sum and its pending sign, then evaluate the inner sum from zero. On the matching close, apply that sign to the finished inner value. The same state handles a unary minus at the start or after an opening parenthesis.

## C++ implementation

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
                // Start the inner sum at zero, saving how its completed value joins the outer expression.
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
        // Valid-input constraints let the parser focus on evaluation.
        return static_cast<int>(value);
    }
};
```

Time **O(n)**. Auxiliary space **O(d)**, excluding the returned result. d is the maximum parenthesis depth.

## Walk through a test

-(2-(3+4)) evaluates inner 7, then -5, then outer 5.
