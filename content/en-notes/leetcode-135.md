---
title: "135. Candy"
subtitle: "Minimize candies when everyone gets one and higher-rated neighbors must get more."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Candy","分发糖果","135","candy","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/candy/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Minimize candies when everyone gets one and higher-rated neighbors must get more.

[LeetCode problem statement](https://leetcode.com/problems/candy/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

The forward pass assigns enough candy to satisfy each left neighbor. The backward pass adds the right-neighbor constraint at descending pairs, using the right neighbor's finalized count. Taking the larger requirement preserves both conditions.

## C++ implementation

```cpp
class Solution {
public:
    int candy(vector<int>& ratings) {
        const int n = ratings.size();
        vector<int> required(n,1);
        // The left-to-right pass computes the minimum imposed by each left neighbor.
        for (int i = 1; i < n; ++i)
            if (ratings[i] > ratings[i-1]) required[i] = required[i-1] + 1;
        // In the backward pass, the right neighbor has already settled its own requirements.
        for (int i = n-2; i >= 0; --i)
            if (ratings[i] > ratings[i+1]) required[i] = max(required[i],required[i+1]+1);
        return accumulate(required.begin(),required.end(),0);
    }
};
```

Time **O(n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

For [1,3,2,1], the minimum allocation is [1,3,2,1]. The peak satisfies both sides for a total of 7.
