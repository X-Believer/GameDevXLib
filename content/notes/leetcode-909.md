---
title: "909. 蛇梯棋"
subtitle: "在蛇梯棋棋盘上投掷六面骰子，求到达终点的最少投掷次数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Snakes and Ladders","蛇梯棋","909","snakes-and-ladders","图的广度优先搜索","Graph BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/snakes-and-ladders/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在蛇梯棋棋盘上投掷六面骰子，求到达终点的最少投掷次数。

[力扣原题与用例](https://leetcode.cn/problems/snakes-and-ladders/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按题目的蛇形编号把格号映到行列，每步掷骰后的传送只执行一次。用 BFS 排队的是传送后的落点。

## C++ 实现

```cpp
class Solution {
public:
    int snakesAndLadders(vector<vector<int>>& board) {
        const int n = board.size(), goal = n*n;
        auto destination = [&](int number) {
            const int layer = (number-1)/n, position = (number-1)%n;
            // 从底边起算层数，奇数层反向编号，再换算成矩阵坐标。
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
                // 传送只在掷骰落点处理一次，BFS 保存传送后的格号。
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

时间复杂度为 **O(n²)**，额外空间为 **O(n²)**，返回结果的空间另计。

## 用例走读

3×3 棋盘若下排中间的 2 有梯子直达 9，第一掷即可获胜。
