---
title: "295. Find Median from Data Stream"
subtitle: "Support a stream of insertions and median queries."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find Median from Data Stream","数据流的中位数","295","find-median-from-data-stream","堆","Heaps","堆","Heaps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/find-median-from-data-stream/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Support a stream of insertions and median queries.

[LeetCode problem statement](https://leetcode.com/problems/find-median-from-data-stream/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

A max-heap keeps the lower half and a min-heap keeps the higher half. Balance their sizes so the median is available at the roots.

## C++ implementation

```cpp
class MedianFinder {
    priority_queue<int> lower;
    priority_queue<int,vector<int>,greater<int>> upper;
public:
    void addNum(int num) {
        // lower owns the smaller half and also the middle element when the size is odd.
        if (lower.empty() || num <= lower.top()) lower.push(num);
        else upper.push(num);
        if (lower.size() < upper.size()) {
            lower.push(upper.top());
            upper.pop();
        } else if (lower.size() > upper.size()+1) {
            upper.push(lower.top());
            lower.pop();
        }
    }

    double findMedian() {
        // Convert before adding so averaging extreme int values does not overflow.
        if (lower.size() == upper.size()) return (static_cast<double>(lower.top()) + upper.top())/2;
        return lower.top();
    }
};
```

Time **O(log n) insert, O(1) query**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

After inserting 2,1,6,3, the heap roots are 2 and 3, whose average is the median 2.5.
