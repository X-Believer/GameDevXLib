---
title: "6. Z 字形变换"
subtitle: "字符按 Z 字路径填入指定行数，再按行读取。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Zigzag Conversion","Z 字形变换","6","zigzag-conversion","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/zigzag-conversion/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

字符按 Z 字路径填入指定行数，再按行读取。

[力扣原题与用例](https://leetcode.cn/problems/zigzag-conversion/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按输入顺序模拟写入行号。从顶行一路向下，到底行时改变步进方向，到顶行再往下走。中间行会从两种方向接到字符，但每行内部仍保持字符到达的顺序，最后直接按行拼接即可。

## C++ 实现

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
            // 到达首行或尾行就掉头，保证下一步仍在合法行内。
            if (row == 0) step = 1;
            if (row == numRows - 1) step = -1;
            row += step;
        }
        string answer;
        answer.reserve(s.size());
        // 逐行读回，同一行中的字符保持输入时抵达的顺序。
        for (const auto& line : rows) answer += line;
        return answer;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

ABCDE 放入三行时，首行收到 A 和 E，中间收到 B 和 D，输出 AEBDC。
