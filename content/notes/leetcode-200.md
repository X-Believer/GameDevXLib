---
title: "200. 岛屿数量"
subtitle: "在网格上按四邻接统计陆地岛屿数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Number of Islands","岛屿数量","200","number-of-islands","图论","Graph theory","图","Graphs","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/number-of-islands/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/number-of-islands.cpp"}]
---

## 题意

在网格上按四邻接统计陆地岛屿数。

[力扣原题与用例](https://leetcode.cn/problems/number-of-islands/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

每块未归组陆地启动一次遍历，或用并查集逐步合并已接触的相邻陆地。一个连通区域只应贡献一次，斜角接触默认不连通。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/number-of-islands.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(m * n * α(n)) ~= O(m * n)
// Space: O(m * n)

class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        if (grid.empty()) {
            return 0;
        }
        int zero_count = 0;
        UnionFind union_find(grid.size() * grid[0].size());
        for (int i = 0; i < grid.size(); ++i) {
            for (int j = 0; j < grid[0].size(); ++j) {
                if (grid[i][j] == '1') {
                    if (i && grid[i][j] == grid[i - 1][j]) {
                        union_find.union_set(index(grid[0].size(), i - 1, j),
                                             index(grid[0].size(), i, j));
                    }
                    if (j && grid[i][j] == grid[i][j - 1]) {
                        union_find.union_set(index(grid[0].size(), i, j - 1),
                                             index(grid[0].size(), i, j));
                    }
                } else {
                    ++zero_count;
                }
            }
        }
        return union_find.size() - zero_count;
    }

private:
    class UnionFind {
    public:
        UnionFind(const int n) : set_(n), count_(n) {
            iota(set_.begin(), set_.end(), 0);
        }

        int find_set(const int x) {
           if (set_[x] != x) {
               set_[x] = find_set(set_[x]);  // Path compression.
           }
           return set_[x];
        }

        void union_set(const int x, const int y) {
            int x_root = find_set(x), y_root = find_set(y);
            if (x_root != y_root) {
                set_[min(x_root, y_root)] = max(x_root, y_root);
                --count_;
            }
        }

        int size() const {
            return count_;
        }

    private:
        vector<int> set_;
        int count_;
    };

    int index(int n, int i, int j) {
        return i * n + j;
    }
};
```
