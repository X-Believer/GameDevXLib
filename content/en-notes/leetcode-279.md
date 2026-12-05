---
title: "279. Perfect Squares"
subtitle: "Express N as a sum of the fewest perfect squares, allowing reuse."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Perfect Squares","完全平方数","279","perfect-squares","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/perfect-squares/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/perfect-squares.cpp"}]
---

## Problem

Express N as a sum of the fewest perfect squares, allowing reuse.

[LeetCode problem statement](https://leetcode.com/problems/perfect-squares/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

For each sum, try every square as the last term and use the previously solved remainder. Zero needs no terms.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/perfect-squares.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n * sqrt(n))
// Space: O(n)

class Solution {
public:
    int numSquares(int n) {
        static vector<int> num{0};
        while (num.size() <= n) {
            int squares = numeric_limits<int>::max();
            for (int i = 1; i * i <= num.size(); ++i) {
                squares = min(squares, num[num.size() - i * i] + 1);
            }
            num.emplace_back(squares);
        }
        return num[n];
    }
};
```
