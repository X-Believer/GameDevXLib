---
title: "12. 整数转罗马数字"
subtitle: "把题目范围内的正整数写成罗马数字。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Integer to Roman","整数转罗马数字","12","integer-to-roman","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/integer-to-roman/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把题目范围内的正整数写成罗马数字。

[力扣原题与用例](https://leetcode.cn/problems/integer-to-roman/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按值从大到小登记符号，也将 900、400、90、40、9、4 的减法写法放入表。重复取当前能扣除的最大项，直到余数为 0。

## C++ 实现

```cpp
class Solution {
public:
    string intToRoman(int num) {
        // 减法写法也作为一个整体参与贪心，避免 9 被拆成 VIIII。
        const pair<int, string_view> symbols[] = {
            {1000,"M"}, {900,"CM"}, {500,"D"}, {400,"CD"}, {100,"C"}, {90,"XC"},
            {50,"L"}, {40,"XL"}, {10,"X"}, {9,"IX"}, {5,"V"}, {4,"IV"}, {1,"I"}
        };
        string answer;
        for (const auto& [value, text] : symbols) {
            // 当前面值已用尽后，剩下的数由更小面值处理。
            while (value <= num) {
                answer += text;
                num -= value;
            }
        }
        return answer;
    }
};
```

时间复杂度为 **O(L)**，额外空间为 **O(1)**，返回结果的空间另计。 L 为输出的罗马数字长度。

## 用例走读

944 应拆成 900、40、4，输出 CMXLIV。
