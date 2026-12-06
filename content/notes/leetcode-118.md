---
title: "118. 杨辉三角"
subtitle: "生成杨辉三角的前若干行。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Pascal's Triangle","杨辉三角","118","pascals-triangle","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/pascals-triangle/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

生成杨辉三角的前若干行。

[力扣原题与用例](https://leetcode.cn/problems/pascals-triangle/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

两端固定为 1，内侧取上一行两个相邻值之和。已经生成的行兼作递推材料，除返回结果外不需要保留另一张表。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<int>> generate(int numRows) {
        vector<vector<int>> result;
        for (int row = 0; row < numRows; ++row) {
            vector<int> next(row + 1, 1);
            // 新行的两端已经置为 1，内部仅依赖上一行两个相邻的项。
            for (int col = 1; col < row; ++col)
                next[col] = result.back()[col - 1] + result.back()[col];
            result.push_back(move(next));
        }
        return result;
    }
};
```

时间复杂度为 **O(n²)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

前四行的末行是 [1,3,3,1]。
