---
title: "763. Partition Labels"
subtitle: "Split a string into as many pieces as possible without sharing a letter between pieces."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Partition Labels","划分字母区间","763","partition-labels","贪心算法","Greedy","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/partition-labels/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Split a string into as many pieces as possible without sharing a letter between pieces.

[LeetCode problem statement](https://leetcode.com/problems/partition-labels/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Record the last occurrence of each letter. Keep extending the current piece to cover all its letters, cutting at the first valid boundary.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> partitionLabels(string s) {
        array<int,26> last{};
        for (int i = 0; i < static_cast<int>(s.size()); ++i) last[s[i]-'a'] = i;
        vector<int> sizes;
        int start = 0, end = 0;
        for (int i = 0; i < static_cast<int>(s.size()); ++i) {
            // A part must extend through the last occurrence of every letter seen in it.
            end = max(end,last[s[i]-'a']);
            if (end == i) {
                sizes.push_back(end-start+1);
                start = i+1;
            }
        }
        return sizes;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

abac cannot split after ab because a reappears at index 2. The part lengths are [3,1].
