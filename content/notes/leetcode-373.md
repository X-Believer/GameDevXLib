---
title: "373. 查找和最小的 K 对数字"
subtitle: "从两个升序数组各选一个数，输出和最小的 K 对。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find K Pairs with Smallest Sums","查找和最小的 K 对数字","373","find-k-pairs-with-smallest-sums","堆","Heaps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-k-pairs-with-smallest-sums/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

从两个升序数组各选一个数，输出和最小的 K 对。

[力扣原题与用例](https://leetcode.cn/problems/find-k-pairs-with-smallest-sums/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把每个固定首项对应的配对视作升序流。堆只保留每条流的首个候选，弹出后推进该流。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
