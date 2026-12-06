---
title: "150. 逆波兰表达式求值"
subtitle: "计算用逆波兰记法给出的表达式。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Evaluate Reverse Polish Notation","逆波兰表达式求值","150","evaluate-reverse-polish-notation","栈","Stacks","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/evaluate-reverse-polish-notation/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

计算用逆波兰记法给出的表达式。

[力扣原题与用例](https://leetcode.cn/problems/evaluate-reverse-polish-notation/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

遇数字入栈，遇运算符先弹右操作数、再弹左操作数。减法和除法会暴露弹栈顺序错误，整数除法遵守题意的向零截断。

## C++ 实现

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
            // 栈顶是右操作数。只有先弹右边再取左边，减法和除法的顺序才正确。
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

时间复杂度为 **O(n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

7 3 - -2 / 表示 (7-3)/-2，结果为 -2。
