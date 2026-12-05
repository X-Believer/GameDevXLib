---
title: "279. 完全平方数"
subtitle: "用最少个完全平方数凑出整数 N，同一个平方数可以重复使用。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Perfect Squares","完全平方数","279","perfect-squares","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/perfect-squares/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/perfect-squares.cpp"}]
---

## 题意

用最少个完全平方数凑出整数 N，同一个平方数可以重复使用。

[力扣原题与用例](https://leetcode.cn/problems/perfect-squares/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

依次求每个金额的最优项，枚举最后放进去的平方数。N 等于零时需零项，这为转移提供起点。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/perfect-squares.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
