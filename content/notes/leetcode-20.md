---
title: "20. 有效的括号"
subtitle: "判断括号序列能否按正确类型和嵌套顺序匹配。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Valid Parentheses","有效的括号","20","valid-parentheses","栈","Stacks","栈","Stacks","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/valid-parentheses/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断括号序列能否按正确类型和嵌套顺序匹配。

[力扣原题与用例](https://leetcode.cn/problems/valid-parentheses/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

左括号入栈，右括号只能消耗栈顶对应的左括号。扫描过程中不能在空栈上配对，扫描结束也不能留下未合上的左括号。

## C++ 实现

```cpp
class Solution {
public:
    bool isValid(string s) {
        string expected;
        for (char ch : s) {
            // 栈里存的是将来需要读到的右括号，栈顶对应最近尚未闭合的一层。
            if (ch == '(') expected += ')';
            else if (ch == '[') expected += ']';
            else if (ch == '{') expected += '}';
            else {
                if (expected.empty() || expected.back() != ch) return false;
                expected.pop_back();
            }
        }
        // 扫描结束后若还有期待项，说明至少有一层没合上。
        return expected.empty();
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

([)] 的符号数量相等，第三个字符却无法匹配栈顶。{[]} 可以配对。
