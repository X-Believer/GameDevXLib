---
title: "12. 整数转罗马数字"
subtitle: "把题目范围内的正整数写成罗马数字。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Integer to Roman","整数转罗马数字","12","integer-to-roman","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/integer-to-roman/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/integer-to-roman.cpp"}]
---

## 题意

把题目范围内的正整数写成罗马数字。

[力扣原题与用例](https://leetcode.cn/problems/integer-to-roman/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按值从大到小登记符号，也将 900、400、90、40、9、4 的减法写法放入表。重复取当前能扣除的最大项，直到余数为 0。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/integer-to-roman.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    string intToRoman(int num) {
        const vector<int> nums{1000, 900, 500, 400, 100, 90,
                               50, 40, 10, 9, 5, 4, 1};
        const vector<string> romans{"M", "CM", "D", "CD", "C", "XC", "L",
                                    "XL", "X", "IX", "V", "IV", "I"};

        string result;
        int i = 0;
        while (num > 0) {
            int times = num / nums[i];
            while (times--) {
                num -= nums[i];
                result.append(romans[i]);
            }
            ++i;
        }
        return result;
    }
};
```
