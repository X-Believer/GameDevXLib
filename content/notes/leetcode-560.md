---
title: "560. 和为 K 的子数组"
subtitle: "统计和等于 K 的连续子数组数量。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Subarray Sum Equals K","和为 K 的子数组","560","subarray-sum-equals-k","子串","Substrings","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/subarray-sum-equals-k/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

统计和等于 K 的连续子数组数量。

[力扣原题与用例](https://leetcode.cn/problems/subarray-sum-equals-k/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

当前前缀和减 K 就是所需的历史前缀。先查频次再登记当前值，并为下标零之前放一个值为零的计数。

## C++ 实现

```cpp
class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<long long,int> prior{{0,1}};
        long long sum = 0;
        int answer = 0;
        for (int value : nums) {
            sum += value;
            // 查的是所有和为 sum-k 的此前前缀。空前缀 0 让从下标 0 开始的段也能计入。
            auto hit = prior.find(sum-k);
            if (hit != prior.end()) answer += hit->second;
            ++prior[sum];
        }
        return answer;
    }
};
```

时间复杂度为 **O(n)（平均）**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[1,-1,0] 中和为零的区间是 [1,-1]、整段与最后的 [0]，共三个。
