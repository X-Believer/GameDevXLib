---
title: "295. 数据流的中位数"
subtitle: "持续加入数字，并随时查询已经加入数字的中位数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find Median from Data Stream","数据流的中位数","295","find-median-from-data-stream","堆","Heaps","堆","Heaps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-median-from-data-stream/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

持续加入数字，并随时查询已经加入数字的中位数。

[力扣原题与用例](https://leetcode.cn/problems/find-median-from-data-stream/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

让大顶堆保留较小的一半，小顶堆保留较大的一半。堆大小最多差一，中位数只需读两个堆顶。

## C++ 实现

```cpp
class MedianFinder {
    priority_queue<int> lower;
    priority_queue<int,vector<int>,greater<int>> upper;
public:
    void addNum(int num) {
        // lower 持有较小的一半，并在总数为奇数时多保留一项。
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
        // 转成 double 后再相加，两极端的 int 值也不会在求平均时溢出。
        if (lower.size() == upper.size()) return (static_cast<double>(lower.top()) + upper.top())/2;
        return lower.top();
    }
};
```

时间复杂度为 **插入 O(log n)，查询 O(1)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

依次加入 2、1、6、3，两个堆顶最后是 2 和 3，取平均得到中位数 2.5。
