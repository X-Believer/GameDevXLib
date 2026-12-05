---
title: "240. 搜索二维矩阵 II"
subtitle: "在每行、每列分别递增的矩阵里寻找目标。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Search a 2D Matrix II","搜索二维矩阵 II","240","search-a-2d-matrix-ii","矩阵","Matrices","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/search-a-2d-matrix-ii/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/search-a-2d-matrix-ii.cpp"}]
---

## 题意

在每行、每列分别递增的矩阵里寻找目标。

[力扣原题与用例](https://leetcode.cn/problems/search-a-2d-matrix-ii/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

从右上角比较。值太大就向左，值太小就向下，每次排除一整列或一整行。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/search-a-2d-matrix-ii.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(m + n)
// Space: O(1)

class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        const int m = matrix.size();
        if (m == 0) {
            return false;
        }
        const int n = matrix[0].size();
        if  (n == 0) {
            return false;
        }
        int count = 0;

        int i = 0, j = n - 1;
        while (i < m && j >= 0) {
            if (matrix[i][j] == target) {
                return true;
            } else if (matrix[i][j] > target) {
                --j;
            } else {
                ++i;
            }
        }

        return false;
    }
};
```
