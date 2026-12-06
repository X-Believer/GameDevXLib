---
title: "502. IPO"
subtitle: "Maximize capital after taking a limited number of projects with capital requirements."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["IPO","IPO","502","ipo","堆","Heaps","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/ipo/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Maximize capital after taking a limited number of projects with capital requirements.

[LeetCode problem statement](https://leetcode.com/problems/ipo/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan projects by requirement and queue affordable profits in a max-heap. Each round takes the largest available gain.

## C++ implementation

```cpp
class Solution {
public:
    int findMaximizedCapital(int k, int capital, vector<int>& profits, vector<int>& required) {
        vector<pair<int,int>> projects;
        for (size_t i = 0; i < profits.size(); ++i) projects.emplace_back(required[i],profits[i]);
        sort(projects.begin(),projects.end());
        priority_queue<int> eligible;
        size_t next = 0;
        for (int attempt = 0; attempt < k; ++attempt) {
            // Add newly affordable projects to the max heap. Previously eligible projects stay affordable.
            while (next < projects.size() && projects[next].first <= capital) eligible.push(projects[next++].second);
            if (eligible.empty()) break;
            // Use the highest affordable profit to maximize funding available next round.
            capital += eligible.top();
            eligible.pop();
        }
        return capital;
    }
};
```

Time **O((n+k) log(n+1))**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

Starting with zero capital, take the profit-1 project first, then the profit-3 project unlocked at capital 1.
