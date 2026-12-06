---
title: "150. Evaluate Reverse Polish Notation"
subtitle: "Evaluate an expression in reverse Polish notation."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Evaluate Reverse Polish Notation","逆波兰表达式求值","150","evaluate-reverse-polish-notation","栈","Stacks","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/evaluate-reverse-polish-notation/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Evaluate an expression in reverse Polish notation.

[LeetCode problem statement](https://leetcode.com/problems/evaluate-reverse-polish-notation/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Push numbers and, for an operator, pop its right operand before its left. Subtraction and division expose reversed operands. Integer division truncates toward zero as required.

## C++ implementation

```cpp
class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        vector<int> values;
        for (const auto& token : tokens) {
            if (token.size() != 1 || string_view("+-*/").find(token[0]) == string_view::npos) {
                values.push_back(stoi(token));
                continue;
            }
            // The stack top is the right operand. Preserve operand order for subtraction and division.
            const int right = values.back();
            values.pop_back();
            int& left = values.back();
            switch (token[0]) {
                case '+': left += right; break;
                case '-': left -= right; break;
                case '*': left *= right; break;
                case '/': left /= right; break;
            }
        }
        return values.back();
    }
};
```

Time **O(n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

7 3 - -2 / evaluates as (7-3)/-2 and yields -2.
