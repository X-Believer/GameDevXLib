---
title: "150. 逆波兰表达式求值"
subtitle: "计算用逆波兰记法给出的表达式。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Evaluate Reverse Polish Notation","逆波兰表达式求值","150","evaluate-reverse-polish-notation","栈","Stacks","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/evaluate-reverse-polish-notation/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/evaluate-reverse-polish-notation.cpp"}]
---

## 题意

计算用逆波兰记法给出的表达式。

[力扣原题与用例](https://leetcode.cn/problems/evaluate-reverse-polish-notation/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

遇数字入栈，遇运算符先弹右操作数、再弹左操作数。减法和除法会暴露弹栈顺序错误，整数除法遵守题意的向零截断。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/evaluate-reverse-polish-notation.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
