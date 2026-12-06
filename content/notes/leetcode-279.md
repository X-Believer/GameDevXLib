---
title: "279. 完全平方数"
subtitle: "用最少个完全平方数凑出整数 N，同一个平方数可以重复使用。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Perfect Squares","完全平方数","279","perfect-squares","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/perfect-squares/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

用最少个完全平方数凑出整数 N，同一个平方数可以重复使用。

[力扣原题与用例](https://leetcode.cn/problems/perfect-squares/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

依次求每个金额的最优项，枚举最后放进去的平方数。N 等于零时需零项，这为转移提供起点。

## C++ 实现

```cpp
class Solution {
public:
    int numSquares(int n) {
        vector<int> uses(n+1,n+1);
        uses[0] = 0;
        for (int total = 1; total <= n; ++total)
            for (int root = 1; root <= total/root; ++root) {
                // 枚举最后一个平方数，剩余值更小，所需项数已算好。
                uses[total] = min(uses[total], uses[total-root*root]+1);
            }
        return uses[n];
    }
};
```

时间复杂度为 **O(n√n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

12 可以用 4+4+4，无法用两个平方数组成。13 可以用 9+4。
