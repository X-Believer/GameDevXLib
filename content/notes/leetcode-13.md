---
title: "13. 罗马数字转整数"
subtitle: "把有效的罗马数字转换为整数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Roman to Integer","罗马数字转整数","13","roman-to-integer","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/roman-to-integer/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把有效的罗马数字转换为整数。

[力扣原题与用例](https://leetcode.cn/problems/roman-to-integer/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

数值较小的符号在较大符号前出现时用减法处理，否则累加。相邻比较成立的前提是输入已经符合标准写法，无须承担校验器的工作。

## C++ 实现

```cpp
class Solution {
public:
    int romanToInt(string s) {
        const unordered_map<char, int> value{{'I',1},{'V',5},{'X',10},{'L',50},
                                             {'C',100},{'D',500},{'M',1000}};
        int result = 0;
        int right = 0;
        for (auto it = s.rbegin(); it != s.rend(); ++it) {
            const int number = value.at(*it);
            // 合法罗马数字里，较小符号紧挨较大符号左侧时，从总和中扣掉它。
            result += number < right ? -number : number;
            right = number;
        }
        return result;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

MCMXCIV 中 CM、XC、IV 分别贡献 900、90、4，总值为 1994。
