---
title: "373. Find K Pairs with Smallest Sums"
subtitle: "Return K pairs with the smallest sums, selecting one value from each sorted array."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find K Pairs with Smallest Sums","查找和最小的 K 对数字","373","find-k-pairs-with-smallest-sums","堆","Heaps","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/find-k-pairs-with-smallest-sums/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Return K pairs with the smallest sums, selecting one value from each sorted array.

[LeetCode problem statement](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Treat the pairs from each fixed first value as a sorted stream. Merge their heads with a min-heap, advancing the stream just popped.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    vector<vector<int>> kSmallestPairs(vector<int>& a, vector<int>& b, int k) {
        if (a.empty() || b.empty() || k <= 0) return {};
        using Pair = tuple<long long, int, int>;
        priority_queue<Pair, vector<Pair>, greater<Pair>> rows;
        for (int i = 0; i < min(k, static_cast<int>(a.size())); ++i)
            rows.emplace(static_cast<long long>(a[i]) + b[0], i, 0);
        vector<vector<int>> answers;
        while (k-- > 0 && !rows.empty()) {
            auto [sum, i, j] = rows.top();
            rows.pop();
            answers.push_back({a[i], b[j]});
            if (j + 1 < b.size())
                rows.emplace(static_cast<long long>(a[i]) + b[j + 1], i, j + 1);
        }
        return answers;
    }
};
```
