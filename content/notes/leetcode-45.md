---
title: "45. 跳跃游戏 II"
subtitle: "每格给出最大跳跃长度，求到末尾的最少跳数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Jump Game II","跳跃游戏 II","45","jump-game-ii","贪心算法","Greedy","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/jump-game-ii/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

每格给出最大跳跃长度，求到末尾的最少跳数。

[力扣原题与用例](https://leetcode.cn/problems/jump-game-ii/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

扫描当前跳数能覆盖的一层，同时累计下一层最远点。到达本层末端就提交一次跳跃，并扩展边界，等价于把区间形式的 BFS 压成两个端点。

## C++ 实现

```cpp
class Solution {
public:
    int jump(vector<int>& nums) {
        int jumps = 0, endOfLayer = 0, furthest = 0;
        for (int i = 0; i + 1 < static_cast<int>(nums.size()); ++i) {
            furthest = max(furthest, i + nums[i]);
            // 本层的每个起跳点都已看过，能用下一层最远点作为新边界。
            if (i == endOfLayer) {
                ++jumps;
                endOfLayer = furthest;
            }
        }
        // 循环在终点前停止，抵达后不额外计一次跳跃。
        return jumps;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[2,3,1,1,4] 可以走 0→1→4，最少跳两次。
