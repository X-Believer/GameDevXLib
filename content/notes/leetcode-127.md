---
title: "127. 单词接龙"
subtitle: "每次改一个字母并且中间词必须在词典中，找最短变换序列的长度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Ladder","单词接龙","127","word-ladder","图的广度优先搜索","Graph BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/word-ladder/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

每次改一个字母并且中间词必须在词典中，找最短变换序列的长度。

[力扣原题与用例](https://leetcode.cn/problems/word-ladder/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把合法单词当节点，单字符替换是一条等长边。双向 BFS 每次扩展较小的前沿，首次相遇给最短层数；起点和终点本身也计入长度。

## C++ 实现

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
            // 总扩展较小的一侧。另一侧最外层作为当前相遇目标。
            if (front.size() > back.size()) front.swap(back);
            unordered_set<string> next;
            for (string word : front) {
                for (char& letter : word) {
                    const char original = letter;
                    for (char ch = 'a'; ch <= 'z'; ++ch) {
                        if (ch == original) continue;
                        letter = ch;
                        if (back.count(word)) return distance + 1;
                        // 入下一层时移出字典，减少不同父节点反复加入同一个词。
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

时间复杂度为 **O(DL²)（平均）**，额外空间为 **O(DL)**，返回结果的空间另计。 D 是词典中的词数，L 是单词长度。每个替换候选在哈希查询时最多读 L 个字符。

## 用例走读

hit→hot→dot→dog→cog 共计五个单词。移除词典中的 cog 后没有合法终点。
