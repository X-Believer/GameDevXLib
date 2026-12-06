---
title: "994. 腐烂的橘子"
subtitle: "腐烂会每分钟扩散到四邻格，求全部橘子腐烂的时间。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Rotting Oranges","腐烂的橘子","994","rotting-oranges","图论","Graph theory","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/rotting-oranges/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

腐烂会每分钟扩散到四邻格，求全部橘子腐烂的时间。

[力扣原题与用例](https://leetcode.cn/problems/rotting-oranges/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

把所有初始腐烂格同时放进队列，逐层扩散。层数耗尽后仍有新鲜格，就无法完成。

## C++ 实现

```cpp
class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        const int rows = grid.size(), cols = grid[0].size();
        queue<pair<int,int>> rotten;
        int fresh = 0;
        // 全部初始腐烂格共同组成第零分钟的起点。
        for (int r = 0; r < rows; ++r) for (int c = 0; c < cols; ++c) {
            if (grid[r][c] == 2) rotten.emplace(r,c);
            if (grid[r][c] == 1) ++fresh;
        }
        int minutes = 0;
        const int dr[] = {-1,1,0,0}, dc[] = {0,0,-1,1};
        while (fresh && !rotten.empty()) {
            size_t wave = rotten.size();
            ++minutes;
            // 这一分钟只处理进入循环前已有的腐烂格，新感染的格留给下一轮。
            while (wave--) {
                auto [r,c] = rotten.front();
                rotten.pop();
                for (int d = 0; d < 4; ++d) {
                    const int x = r+dr[d], y = c+dc[d];
                    if (x < 0 || x >= rows || y < 0 || y >= cols || grid[x][y] != 1) continue;
                    grid[x][y] = 2;
                    --fresh;
                    rotten.emplace(x,y);
                }
            }
        }
        return fresh ? -1 : minutes;
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(mn)**，返回结果的空间另计。

## 用例走读

[2,1,1,2] 两侧同时感染，中间两个橘子都在第一分钟变坏。
