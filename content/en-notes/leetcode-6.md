---
title: "6. Zigzag Conversion"
subtitle: "Read a string row by row after placing its characters on a zigzag with a fixed number of rows."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Zigzag Conversion","Z 字形变换","6","zigzag-conversion","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/zigzag-conversion/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/zigzag-conversion.cpp"}]
---

## Problem

Read a string row by row after placing its characters on a zigzag with a fixed number of rows.

[LeetCode problem statement](https://leetcode.com/problems/zigzag-conversion/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

One trip down and back up spans 2r−2 positions. Visit each row's vertical and diagonal indices, omitting the second visit on the first and last rows. One row returns the original string.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/zigzag-conversion.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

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
