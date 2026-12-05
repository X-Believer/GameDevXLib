---
title: "290. 单词规律"
subtitle: "判断模式字符与一句话中的单词是否形成一一对应。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Pattern","单词规律","290","word-pattern","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/word-pattern/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/word-pattern.cpp"}]
---

## 题意

判断模式字符与一句话中的单词是否形成一一对应。

[力扣原题与用例](https://leetcode.cn/problems/word-pattern/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

对齐字符和单词序列，用双向关联阻止两个字符抢占同一个词，也阻止一个字符换词。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/word-pattern.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(c), c is unique count of pattern

class Solution {
public:
    bool wordPattern(string pattern, string str) {
        // Count the words.
        int cnt = str.empty() ? 0 : 1;
        for (const auto& c : str) {
            if (c == ' ') {
                ++cnt;
            }
        }
        if (pattern.size() != cnt) {
            return false;
        }

        unordered_map<string, char> w2p;
        unordered_map<char, string> p2w;
        int i = 0, j = 0;
        for (const auto& p : pattern) {
            // Get a word at a time without saving all the words.
            j = str.find(" ", i);
            if (j == string::npos) {
                j = str.length();
            }
            const string w = str.substr(i, j - i);

            if (!w2p.count(w) && !p2w.count(p)) {
                // Build mapping. Space: O(c)
                w2p[w] = p;
                p2w[p] = w;
            } else if (!w2p.count(w) || w2p[w] != p) {
                // Contradict mapping.
                return false;
            }
            i = j + 1;
        }
        return true;
    }
};
```
