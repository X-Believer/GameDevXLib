---
title: "55. Jump Game"
subtitle: "Decide whether the last array position is reachable from the first."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Jump Game","跳跃游戏","55","jump-game","贪心算法","Greedy","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/jump-game/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Decide whether the last array position is reachable from the first.

[LeetCode problem statement](https://leetcode.com/problems/jump-game/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Track the farthest reachable index. Extend it only from positions already covered. At the first uncovered index, later jump lengths cannot help.

## C++ implementation

```cpp
class Solution {
public:
    bool canJump(vector<int>& nums) {
        int bound = 0;
        const int last = nums.size() - 1;
        for (int i = 0; i <= last; ++i) {
            // Establish that i is reachable before using its jump length.
            if (i > bound) return false;
            bound = max(bound, i + nums[i]);
            if (bound >= last) return true;
        }
        return false;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[3,2,1,0,4] reaches index 3 and stalls there, so the result is false.
