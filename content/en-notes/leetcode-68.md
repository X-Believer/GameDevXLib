---
title: "68. Text Justification"
subtitle: "Lay out words to a fixed line width with full justification except on the last line."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Text Justification","文本左右对齐","68","text-justification","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/text-justification/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Lay out words to a fixed line width with full justification except on the last line.

[LeetCode problem statement](https://leetcode.com/problems/text-justification/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Pack the maximum number of words into each line. Divide extra spaces across gaps, assigning leftovers to the leftmost gaps. Last and single-word lines are padded on the right.

## C++ implementation

```cpp
class Solution {
public:
    vector<string> fullJustify(vector<string>& words, int maxWidth) {
        vector<string> lines;
        const int n = words.size();
        for (int first = 0; first < n;) {
            int end = first + 1, characters = words[first].size();
            // While packing, leave at least one space for every gap.
            while (end < n && characters + static_cast<int>(words[end].size()) + end - first <= maxWidth) {
                characters += words[end++].size();
            }
            int gaps = end - first - 1, spaces = maxWidth - characters;
            const bool leftJustified = end == n || gaps == 0;
            string line;
            for (int i = first; i < end; ++i) {
                if (i != first) {
                    // Give the extra spaces to the leftmost gaps on fully justified lines.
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

Time **O(L)**. Auxiliary space **O(1)**, excluding the returned result. L counts all output characters, including justification spaces.

## Walk through a test

At width 8, a, b, and cc form a  b  cc. The last line dddddd is padded by two spaces.
