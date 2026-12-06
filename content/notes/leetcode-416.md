---
title: "416. 分割等和子集"
subtitle: "判断一组正整数能否拆成两个等和子集。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Partition Equal Subset Sum","分割等和子集","416","partition-equal-subset-sum","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/partition-equal-subset-sum/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

判断一组正整数能否拆成两个等和子集。

[力扣原题与用例](https://leetcode.cn/problems/partition-equal-subset-sum/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

总和必须为偶数，问题等价于凑出一半。对每个数倒序更新布尔状态，避免同一轮反复使用当前数。

## C++ 实现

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
            // 倒序遍历金额，reachable[sum-value] 仍来自上一轮，每个数只用一次。
            for (int sum = half; sum >= value; --sum)
                reachable[sum] = reachable[sum] || reachable[sum-value];
            if (reachable[half]) return true;
        }
        return reachable[half];
    }
};
```

时间复杂度为 **O(nS)**，额外空间为 **O(S)**，返回结果的空间另计。 S 为总和的一半。空间随数值总和增长，即使数组元素个数很小也可能比输入长度大。

## 用例走读

[1,5,11,5] 可拆成 [11] 和 [1,5,5]。[1,2,5] 不能重复用 2 凑到 4。
