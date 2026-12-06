---
title: "127. Word Ladder"
subtitle: "Find the shortest word chain through valid dictionary words, changing one letter at a time."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Ladder","单词接龙","127","word-ladder","图的广度优先搜索","Graph BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/word-ladder/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the shortest word chain through valid dictionary words, changing one letter at a time.

[LeetCode problem statement](https://leetcode.com/problems/word-ladder/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Model words as vertices and one-letter changes as equal-cost edges. Bidirectional BFS expands the smaller frontier and stops when they meet. The chain length includes both endpoints.

## C++ implementation

```cpp
class Solution {
public:
    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
        unordered_set<string> unused(wordList.begin(),wordList.end());
        if (!unused.count(endWord)) return 0;
        unordered_set<string> front{beginWord}, back{endWord};
        unused.erase(beginWord);
        unused.erase(endWord);
        int distance = 1;
        while (!front.empty() && !back.empty()) {
            // Always expand the smaller frontier and test for a connection to the other one.
            if (front.size() > back.size()) front.swap(back);
            unordered_set<string> next;
            for (string word : front) {
                for (char& letter : word) {
                    const char original = letter;
                    for (char ch = 'a'; ch <= 'z'; ++ch) {
                        if (ch == original) continue;
                        letter = ch;
                        if (back.count(word)) return distance + 1;
                        // Erase on discovery so different parents cannot enqueue the same word.
                        if (unused.erase(word)) next.insert(word);
                    }
                    letter = original;
                }
            }
            front.swap(next);
            ++distance;
        }
        return 0;
    }
};
```

Time **O(DL²) expected**. Auxiliary space **O(DL)**, excluding the returned result. D is the dictionary size and L the word length. A hash lookup can read all L characters of a candidate.

## Walk through a test

hit to hot to dot to dog to cog counts five words. Removing cog from the bank makes it unreachable.
