---
title: "909. 蛇梯棋"
subtitle: "在蛇梯棋棋盘上投掷六面骰子，求到达终点的最少投掷次数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Snakes and Ladders","蛇梯棋","909","snakes-and-ladders","图的广度优先搜索","Graph BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/snakes-and-ladders/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/snakes-and-ladders.cpp"}]
---

## 题意

在蛇梯棋棋盘上投掷六面骰子，求到达终点的最少投掷次数。

[力扣原题与用例](https://leetcode.cn/problems/snakes-and-ladders/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按题目的蛇形编号把格号映到行列，每步掷骰后的传送只执行一次。用 BFS 排队的是传送后的落点。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/snakes-and-ladders.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
