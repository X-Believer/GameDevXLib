---
title: "6. Z 字形变换"
subtitle: "字符按 Z 字路径填入指定行数，再按行读取。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Zigzag Conversion","Z 字形变换","6","zigzag-conversion","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/zigzag-conversion/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/zigzag-conversion.cpp"}]
---

## 题意

字符按 Z 字路径填入指定行数，再按行读取。

[力扣原题与用例](https://leetcode.cn/problems/zigzag-conversion/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

一次从顶到底再回到顶的周期是 2r−2。逐行用周期找正向落点和斜向落点，首尾行只有一种落点。只有一行时直接返回原串。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/zigzag-conversion.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    string convert(string s, int numRows) {
        if (numRows == 1) {
            return s;
        }
        const int step = 2 * numRows - 2;
        string zigzag;
        for (int i = 0; i < numRows; ++i) {
            for (int j = i; j < s.length(); j += step) {
                zigzag.push_back(s[j]);
                if (0 < i && i < numRows - 1 &&
                    j + step - 2 * i < s.length()) {
                    zigzag.push_back(s[j + step - 2 * i]);
                }
            }
        }
        return zigzag;
    }
};
```
