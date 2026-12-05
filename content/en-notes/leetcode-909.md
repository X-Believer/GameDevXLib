---
title: "909. Snakes and Ladders"
subtitle: "Find the fewest die rolls to reach the end of a Snakes and Ladders board."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Snakes and Ladders","蛇梯棋","909","snakes-and-ladders","图的广度优先搜索","Graph BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/snakes-and-ladders/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/snakes-and-ladders.cpp"}]
---

## Problem

Find the fewest die rolls to reach the end of a Snakes and Ladders board.

[LeetCode problem statement](https://leetcode.com/problems/snakes-and-ladders/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Convert labels using alternating row direction. Apply at most one jump after a roll, and enqueue its destination in BFS.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/snakes-and-ladders.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n^2)
// Space: O(n^2)

class Solution {
public:
    int snakesAndLadders(vector<vector<int>>& board) {
        const int n = board.size();
        unordered_map<int, int> lookup;
        lookup[1] = 0;
        queue<int> q({1});
        while (!q.empty()) {
            const auto s = q.front(); q.pop();
            if (s == n * n) {
                return lookup[s];
            }
            for (int i = s + 1; i < min(s + 6, n * n) + 1; ++i) {
                int r, c;
                tie(r, c) = coordinate(n, i);
                int s2 = i;
                if (board[r][c] != -1) {
                    s2 = board[r][c];
                }
                if (!lookup.count(s2)) {
                    lookup[s2] = lookup[s] + 1;
                    q.emplace(s2);
                }
            }
        }
        return -1;
    }

private:
    pair<int, int> coordinate(int n, int s) {
        const int a = (s - 1) / n;
        const int b = (s - 1) % n;
        const int r = n - 1 - a;
        const int c = (r % 2 != n % 2) ? b : n - 1 - b;
        return {r, c};
    }
};
```
