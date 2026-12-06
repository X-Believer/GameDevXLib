---
title: "68. 文本左右对齐"
subtitle: "按指定行宽排版单词，让普通行左右对齐，末行左对齐。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Text Justification","文本左右对齐","68","text-justification","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/text-justification/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

按指定行宽排版单词，让普通行左右对齐，末行左对齐。

[力扣原题与用例](https://leetcode.cn/problems/text-justification/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

先尽量多塞单词确定一行；普通行把剩余空格均分到间隙，余数给靠左的间隙。末行和只有一个词的行在右侧补齐。

## C++ 实现

```cpp
class Solution {
public:
    vector<string> fullJustify(vector<string>& words, int maxWidth) {
        vector<string> lines;
        const int n = words.size();
        for (int first = 0; first < n;) {
            int end = first + 1, characters = words[first].size();
            // 放进下一个词时，每个间隔至少预留一格。
            while (end < n && characters + static_cast<int>(words[end].size()) + end - first <= maxWidth) {
                characters += words[end++].size();
            }
            int gaps = end - first - 1, spaces = maxWidth - characters;
            const bool leftJustified = end == n || gaps == 0;
            string line;
            for (int i = first; i < end; ++i) {
                if (i != first) {
                    // 非末行的余数分给最靠左的间隔。
                    const int gap = leftJustified ? 1 : spaces / gaps + (i - first <= spaces % gaps);
                    line.append(gap, ' ');
                }
                line += words[i];
            }
            line.resize(maxWidth, ' ');
            lines.push_back(move(line));
            first = end;
        }
        return lines;
    }
};
```

时间复杂度为 **O(L)**，额外空间为 **O(1)**，返回结果的空间另计。 L 表示所有输出行含填充空格的总字符数。

## 用例走读

宽 8 时，a、b、cc 可排成 a··b··cc，最后一行 dddddd 右边补两个空格。
