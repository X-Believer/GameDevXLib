---
title: "416. 分割等和子集"
subtitle: "判断一组正整数能否拆成两个等和子集。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Partition Equal Subset Sum","分割等和子集","416","partition-equal-subset-sum","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/partition-equal-subset-sum/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/partition-equal-subset-sum.cpp"}]
---

## 题意

判断一组正整数能否拆成两个等和子集。

[力扣原题与用例](https://leetcode.cn/problems/partition-equal-subset-sum/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

总和必须为偶数，问题等价于凑出一半。对每个数倒序更新布尔状态，避免同一轮反复使用当前数。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/partition-equal-subset-sum.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n * s), s is the sum of nums.
// Space: O(s)

class Solution {
public:
    bool canPartition(vector<int>& nums) {
       const auto sum = accumulate(nums.cbegin(), nums.cend(), 0);
       if (sum % 2) {
           return false;
       }

       vector<bool> dp(sum / 2 + 1);
       dp[0]  = true;
       for (const auto& num : nums) {
           for (int i = dp.size() - 1; i >= 0; --i) {
               if (num <= i) {
                   dp[i] = dp[i] || dp[i - num];
               }
           }
       }
       return dp.back();
    }
};
```
