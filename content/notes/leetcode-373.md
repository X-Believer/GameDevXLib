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

```cpp
class Solution {
public:
    vector<vector<int>> kSmallestPairs(vector<int>& a, vector<int>& b, int k) {
        using Cursor = tuple<long long,int,int>;
        priority_queue<Cursor,vector<Cursor>,greater<Cursor>> queue;
        if (a.empty() || b.empty() || k <= 0) return {};
        // 固定 a[i] 后，一行已按和升序。第 k 行以后的首项前面至少已有 k 个同样小的候选。
        for (int i = 0; i < min(k,static_cast<int>(a.size())); ++i)
            queue.emplace(static_cast<long long>(a[i])+b[0],i,0);
        vector<vector<int>> answer;
        while (k-- > 0 && !queue.empty()) {
            const auto [sum,i,j] = queue.top();
            queue.pop();
            answer.push_back({a[i],b[j]});
            // 堆中每一行只保留最先尚未消费的配对。
            if (j+1 < static_cast<int>(b.size()))
                queue.emplace(static_cast<long long>(a[i])+b[j+1],i,j+1);
        }
        return answer;
    }
};
```

时间复杂度为 **O(k log(min(m,k)+1))**，额外空间为 **O(min(m,k))**，返回结果的空间另计。 m 为第一个数组长度，堆最多保留 min(m,k) 行的头部。

## 用例走读

从 [1,7] 和 [2,4] 取和最小的三对，应先取完第一行 [1,2]、[1,4]，再取 [7,2]。
