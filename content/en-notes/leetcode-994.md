---
title: "994. Rotting Oranges"
subtitle: "Find the time to rot all oranges through four-way spread each minute."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Rotting Oranges","腐烂的橘子","994","rotting-oranges","图论","Graph theory","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/rotting-oranges/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find the time to rot all oranges through four-way spread each minute.

[LeetCode problem statement](https://leetcode.com/problems/rotting-oranges/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Run BFS from all rotten oranges at once. If fresh cells remain after the queue empties, the process cannot finish.

## C++ implementation

```cpp
class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        const int rows = grid.size(), cols = grid[0].size();
        queue<pair<int,int>> rotten;
        int fresh = 0;
        // All initially rotten oranges form the minute-zero frontier together.
        for (int r = 0; r < rows; ++r) for (int c = 0; c < cols; ++c) {
            if (grid[r][c] == 2) rotten.emplace(r,c);
            if (grid[r][c] == 1) ++fresh;
        }
        int minutes = 0;
        const int dr[] = {-1,1,0,0}, dc[] = {0,0,-1,1};
        while (fresh && !rotten.empty()) {
            size_t wave = rotten.size();
            ++minutes;
            // Process only the wave present at the minute's start. Newly rotten cells spread in the next round.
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

Time **O(mn)**. Auxiliary space **O(mn)**, excluding the returned result.

## Walk through a test

In [2,1,1,2] both ends spread simultaneously and the two middle oranges rot in one minute.
