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

```cpp
class Solution {
public:
    vector<vector<int>> kSmallestPairs(vector<int>& a, vector<int>& b, int k) {
        using Cursor = tuple<long long,int,int>;
        priority_queue<Cursor,vector<Cursor>,greater<Cursor>> queue;
        if (a.empty() || b.empty() || k <= 0) return {};
        // With a[i] fixed, one row is sorted by sum. Rows after the first k cannot improve the first k choices.
        for (int i = 0; i < min(k,static_cast<int>(a.size())); ++i)
            queue.emplace(static_cast<long long>(a[i])+b[0],i,0);
        vector<vector<int>> answer;
        while (k-- > 0 && !queue.empty()) {
            const auto [sum,i,j] = queue.top();
            queue.pop();
            answer.push_back({a[i],b[j]});
            // Keep only the next unconsumed pair from each row.
            if (j+1 < static_cast<int>(b.size()))
                queue.emplace(static_cast<long long>(a[i])+b[j+1],i,j+1);
        }
        return answer;
    }
};
```

Time **O(k log(min(m,k)+1))**. Auxiliary space **O(min(m,k))**, excluding the returned result. m is the first array length. The heap holds at most min(m,k) row heads.

## Walk through a test

For [1,7] and [2,4], the three smallest pairs are [1,2], [1,4], and [7,2].
