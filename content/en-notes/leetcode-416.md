---
title: "416. Partition Equal Subset Sum"
subtitle: "Decide whether positive integers can be split into equal-sum subsets."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Partition Equal Subset Sum","分割等和子集","416","partition-equal-subset-sum","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/partition-equal-subset-sum/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Decide whether positive integers can be split into equal-sum subsets.

[LeetCode problem statement](https://leetcode.com/problems/partition-equal-subset-sum/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

The total must be even. Solve subset sum for half, updating targets backward so each input is used at most once.

## C++ implementation

```cpp
class Solution {
public:
    bool canPartition(vector<int>& nums) {
        const int total = accumulate(nums.begin(),nums.end(),0);
        if (total%2) return false;
        const int half = total/2;
        vector<bool> reachable(half+1);
        reachable[0] = true;
        for (int value : nums) {
            // Iterate sums downward so the source state still belongs to the previous round.
            for (int sum = half; sum >= value; --sum)
                reachable[sum] = reachable[sum] || reachable[sum-value];
            if (reachable[half]) return true;
        }
        return reachable[half];
    }
};
```

Time **O(nS)**. Auxiliary space **O(S)**, excluding the returned result. S is half the total sum. Space depends on the numeric target and can exceed the input length.

## Walk through a test

[1,5,11,5] can split at sum 11. [1,2,5] cannot reuse the 2 to make 4.
