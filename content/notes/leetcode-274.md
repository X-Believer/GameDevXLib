---
title: "274. H 指数"
subtitle: "求研究者至少有 H 篇论文各被引用 H 次时，H 的最大取值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["H-Index","H 指数","274","h-index","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/h-index/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求研究者至少有 H 篇论文各被引用 H 次时，H 的最大取值。

[力扣原题与用例](https://leetcode.cn/problems/h-index/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

题目只需比较到论文总数，超出总数的引用量放进同一个桶。从高往低累计，直到累计论文数达到阈值。

## C++ 实现

```cpp
class Solution {
public:
    int hIndex(vector<int>& citations) {
        const int n = citations.size();
        vector<int> frequency(n+1);
        // H 指数最多为总论文数。再大的引用量对任何候选 H 的作用都一样。
        for (int c : citations) ++frequency[min(n,c)];
        int papers = 0;
        for (int h = n; h >= 0; --h) {
            papers += frequency[h];
            if (papers >= h) return h;
        }
        return 0;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[3,0,6,1,5] 有三篇至少被引用三次，却只有两篇至少被引用四次，应为 3。
