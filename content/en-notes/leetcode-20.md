---
title: "20. Valid Parentheses"
subtitle: "Check whether a bracket string has matching types and valid nesting."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Valid Parentheses","有效的括号","20","valid-parentheses","栈","Stacks","栈","Stacks","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/valid-parentheses/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Check whether a bracket string has matching types and valid nesting.

[LeetCode problem statement](https://leetcode.com/problems/valid-parentheses/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Push opening brackets. Every closing bracket must match the opener on top of the stack. Reject a pop from an empty stack and require an empty stack at the end.

## C++ implementation

```cpp
class Solution {
public:
    bool isValid(string s) {
        string expected;
        for (char ch : s) {
            // The stack stores expected closing characters, with the innermost one on top.
            if (ch == '(') expected += ')';
            else if (ch == '[') expected += ']';
            else if (ch == '{') expected += '}';
            else {
                if (expected.empty() || expected.back() != ch) return false;
                expected.pop_back();
            }
        }
        // A leftover expectation means some opening bracket never closed.
        return expected.empty();
    }
};
```

Time **O(n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

The counts in ([)] balance, but the third character mismatches the stack top. {[]} is valid.
