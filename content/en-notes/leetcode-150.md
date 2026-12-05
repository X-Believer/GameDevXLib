---
title: "150. Evaluate Reverse Polish Notation"
subtitle: "Evaluate an expression in reverse Polish notation."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Evaluate Reverse Polish Notation","逆波兰表达式求值","150","evaluate-reverse-polish-notation","栈","Stacks","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/evaluate-reverse-polish-notation/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/evaluate-reverse-polish-notation.cpp"}]
---

## Problem

Evaluate an expression in reverse Polish notation.

[LeetCode problem statement](https://leetcode.com/problems/evaluate-reverse-polish-notation/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Push numbers and, for an operator, pop its right operand before its left. Subtraction and division expose reversed operands. Integer division truncates toward zero as required.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/evaluate-reverse-polish-notation.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(n)

class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        if (tokens.empty()) {
            return 0;
        }
        stack<string> s;
        for (const auto& tok : tokens) {
            if (!is_operator(tok)) {
                s.emplace(tok);
            } else {
                auto&& y = stoi(s.top());
                s.pop();
                auto&& x = stoi(s.top());
                s.pop();
                if (tok[0] == '+') {
                    x += y;
                } else if (tok[0] == '-') {
                    x -= y;
                } else if (tok[0] == '*') {
                    x *= y;
                } else {
                    x /= y;
                }
                s.emplace(to_string(x));
            }
        }
        return stoi(s.top());
    }

private:
    bool is_operator(const string& op) {
        return op.length() == 1 && string("+-*/").find(op) != string::npos;
    }
};
```
