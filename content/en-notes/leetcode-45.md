---
title: "45. Jump Game II"
subtitle: "Find the fewest jumps to the end when each cell gives its maximum jump length."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Jump Game II","跳跃游戏 II","45","jump-game-ii","贪心算法","Greedy","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/jump-game-ii/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the fewest jumps to the end when each cell gives its maximum jump length.

[LeetCode problem statement](https://leetcode.com/problems/jump-game-ii/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan the range reachable in the current number of jumps while accumulating the next range's farthest point. Commit a jump at the current boundary. This is breadth-first layering compressed into interval endpoints.

## C++ implementation

```cpp
class Solution {
public:
    int jump(vector<int>& nums) {
        int jumps = 0, endOfLayer = 0, furthest = 0;
        for (int i = 0; i + 1 < static_cast<int>(nums.size()); ++i) {
            furthest = max(furthest, i + nums[i]);
            // Once every launch point in this layer has been scanned, commit the next boundary.
            if (i == endOfLayer) {
                ++jumps;
                endOfLayer = furthest;
            }
        }
        // Stop before the destination so reaching it does not add another jump.
        return jumps;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[2,3,1,1,4] reaches the end via indices 0, 1, and 4 in two jumps.
