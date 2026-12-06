---
title: "198. 打家劫舍"
subtitle: "从一排房屋取收益，不能选择相邻房屋，求最大总额。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["House Robber","打家劫舍","198","house-robber","动态规划","Dynamic programming","一维动态规划","1D dynamic programming","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/house-robber/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

从一排房屋取收益，不能选择相邻房屋，求最大总额。

[力扣原题与用例](https://leetcode.cn/problems/house-robber/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

到当前位置只有两种选择。跳过它继承上一格最优，选它就加到上上格最优。两条状态足够滚动，空前缀按零计。

## C++ 实现

```cpp
class Solution {
public:
    int rob(vector<int>& nums) {
        int previous = 0, beforePrevious = 0;
        for (int value : nums) {
            // 选择这栋房子时隔开上一栋，接到倒数第二个前缀的最优解上。
            const int next = max(previous,beforePrevious+value);
            beforePrevious = previous;
            previous = next;
        }
        return previous;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[2,7,9,3,1] 选下标 0、2、4，得到最大收益 12。
