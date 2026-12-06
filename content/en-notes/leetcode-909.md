---
title: "909. Snakes and Ladders"
subtitle: "Find the fewest die rolls to reach the end of a Snakes and Ladders board."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Snakes and Ladders","蛇梯棋","909","snakes-and-ladders","图的广度优先搜索","Graph BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/snakes-and-ladders/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the fewest die rolls to reach the end of a Snakes and Ladders board.

[LeetCode problem statement](https://leetcode.com/problems/snakes-and-ladders/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Convert labels using alternating row direction. Apply at most one jump after a roll, and enqueue its destination in BFS.

## C++ implementation

```cpp
class Solution {
public:
    int snakesAndLadders(vector<vector<int>>& board) {
        const int n = board.size(), goal = n*n;
        auto destination = [&](int number) {
            const int layer = (number-1)/n, position = (number-1)%n;
            // Count layers from the bottom, reversing the column on odd layers.
            const int col = layer%2 ? n-1-position : position;
            const int portal = board[n-1-layer][col];
            return portal < 0 ? number : portal;
        };
        vector<int> rolls(goal+1,-1);
        queue<int> states;
        rolls[1] = 0;
        states.push(1);
        while (!states.empty()) {
            const int here = states.front();
            states.pop();
            if (here == goal) return rolls[here];
            for (int square = here+1; square <= min(here+6,goal); ++square) {
                // Apply at most one jump for this die landing. BFS records the resulting square.
                const int next = destination(square);
                if (rolls[next] >= 0) continue;
                rolls[next] = rolls[here]+1;
                states.push(next);
            }
        }
        return -1;
    }
};
```

Time **O(n²)**. Auxiliary space **O(n²)**, excluding the returned result.

## Walk through a test

On a 3×3 board, a ladder from the bottom-middle square 2 to 9 wins in one roll.
