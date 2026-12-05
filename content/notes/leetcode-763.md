---
title: "763. 划分字母区间"
subtitle: "把字符串切成尽可能多段，使同一字母只出现在其中一段。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Partition Labels","划分字母区间","763","partition-labels","贪心算法","Greedy","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/partition-labels/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/partition-labels.cpp"}]
---

## 题意

把字符串切成尽可能多段，使同一字母只出现在其中一段。

[力扣原题与用例](https://leetcode.cn/problems/partition-labels/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

先记录字母最后出现的位置。当前段右界必须覆盖迄今见到的每个字母的最后位置，到达右界便可以切开。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/partition-labels.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(n)

class Solution {
public:
    vector<int> partitionLabels(string S) {
        unordered_map<int, int> lookup;
        for (int i = 0; i < S.length(); ++i) {
            lookup[S[i]] = i;
        }
        int first = 0, last = 0;
        vector<int> result;
        for (int i = 0; i < S.length(); ++i) {
            last = max(last, lookup[S[i]]);
            if (i == last) {
                result.emplace_back(i - first + 1);
                first = i + 1;
            }
        }
        return result;
    }
};
```
