---
title: "502. IPO"
subtitle: "Maximize capital after taking a limited number of projects with capital requirements."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["IPO","IPO","502","ipo","堆","Heaps","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/ipo/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/ipo.cpp"}]
---

## Problem

Maximize capital after taking a limited number of projects with capital requirements.

[LeetCode problem statement](https://leetcode.com/problems/ipo/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan projects by requirement and queue affordable profits in a max-heap. Each round takes the largest available gain.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/ipo.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(nlogn)
// Space: O(n)

class Solution {
public:
    int findMaximizedCapital(int k, int W, vector<int>& Profits, vector<int>& Capital) {
        vector<pair<int, int>> future;
        for (int i = 0; i < Profits.size(); ++i) {
            future.emplace_back(Capital[i], Profits[i]);
        }
        sort(future.begin(), future.end(), greater<pair<int, int>>());

        priority_queue<int> curr;
        while (k--) {
            while (!future.empty() && future.back().first <= W) {
                curr.emplace(future.back().second);
                future.pop_back();
            }
            if (!curr.empty()) {
                W += curr.top();
                curr.pop();
            }
        }
        return W;
    }
};
```
