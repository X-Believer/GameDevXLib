---
title: "55. 跳跃游戏"
subtitle: "判断从首位出发是否能跳到数组末尾。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Jump Game","跳跃游戏","55","jump-game","贪心算法","Greedy","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/jump-game/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断从首位出发是否能跳到数组末尾。

[力扣原题与用例](https://leetcode.cn/problems/jump-game/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用最远可达位置表示当前能覆盖的前缀。只有下标在覆盖范围内才能拿它更新边界；首次遇到覆盖不到的位置时，后面的跳跃长度也帮不上忙。

## C++ 实现

```cpp
class Solution {
public:
    bool canJump(vector<int>& nums) {
        int bound = 0;
        const int last = nums.size() - 1;
        for (int i = 0; i <= last; ++i) {
            // 先确认脚下可达，才有资格用该位置的跳跃能力更新边界。
            if (i > bound) return false;
            bound = max(bound, i + nums[i]);
            if (bound >= last) return true;
        }
        return false;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[3,2,1,0,4] 能到下标 3，但那里不能继续跳，返回 false。
