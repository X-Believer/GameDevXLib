---
title: "6. Zigzag Conversion"
subtitle: "Read a string row by row after placing its characters on a zigzag with a fixed number of rows."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Zigzag Conversion","Z 字形变换","6","zigzag-conversion","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/zigzag-conversion/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Read a string row by row after placing its characters on a zigzag with a fixed number of rows.

[LeetCode problem statement](https://leetcode.com/problems/zigzag-conversion/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Simulate the row number as the input is read. Turn at the first and last rows so each interior row receives both downward and upward visits. The row buffers preserve arrival order and can be joined directly.

## C++ implementation

```cpp
class Solution {
public:
    string convert(string s, int numRows) {
        if (numRows <= 1 || static_cast<int>(s.size()) <= numRows) return s;
        vector<string> rows(numRows);
        int row = 0;
        int step = 1;
        for (char ch : s) {
            rows[row].push_back(ch);
            // Reverse at the top and bottom before stepping to the next row.
            if (row == 0) step = 1;
            if (row == numRows - 1) step = -1;
            row += step;
        }
        string answer;
        answer.reserve(s.size());
        // Reading the rows preserves the arrival order within each row.
        for (const auto& line : rows) answer += line;
        return answer;
    }
};
```

Time **O(n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

With ABCDE and three rows, the first row receives A and E, the second B and D, and the result is AEBDC.
