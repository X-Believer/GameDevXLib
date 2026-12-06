---
title: "77. Combinations"
subtitle: "Enumerate all k-element subsets of the numbers 1 through n."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Combinations","组合","77","combinations","回溯","Backtracking","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/combinations/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Enumerate all k-element subsets of the numbers 1 through n.

[LeetCode problem statement](https://leetcode.com/problems/combinations/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Use increasing choices to encode an unordered combination exactly once. Prune a branch when too few candidates remain, or iterate combinations in lexicographic order.

## C++ implementation

```cpp
class Solution {
public:
    vector<vector<int>> combine(int n, int k) {
        vector<vector<int>> result;
        vector<int> path;
        auto choose = [&](auto&& self, int next, int left) -> void {
            if (!left) {
                result.push_back(path);
                return;
            }
            // Keep at least left-1 larger choices after i.
            for (int i = next; i <= n - left + 1; ++i) {
                path.push_back(i);
                self(self, i + 1, left - 1);
                path.pop_back();
            }
        };
        choose(choose, 1, k);
        return result;
    }
};
```

Time **O(k·C(n,k))**. Auxiliary space **O(k)**, excluding the returned result. C(n,k) counts the combinations, each copied at length k.

## Walk through a test

Choosing two values from 1 through 4 yields six combinations, ending at [3,4].
