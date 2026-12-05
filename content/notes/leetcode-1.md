---
title: "1. 两数之和"
subtitle: "在数组中找出和等于目标值的两个下标，每个位置最多用一次。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Two Sum","两数之和","1","two-sum","哈希","Hashing","哈希表","Hash maps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/two-sum/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/two-sum.cpp"}]
---

## 题意

在数组中找出和等于目标值的两个下标，每个位置最多用一次。

[力扣原题与用例](https://leetcode.cn/problems/two-sum/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

扫描到 x 时，用哈希表查询已经见过的 target−x，查完再存 x。插入顺序能处理一对相等元素，并排除同一个位置和自己配对。

## C++ 实现

以 `[3, 3]` 和目标值 `6` 为例。扫到第一个 `3` 时，哈希表为空，只登记下标 `0`。扫到第二个 `3` 时，用补数 `3` 找到下标 `0`，与当前下标 `1` 配成答案。先查后写可以避免让同一个下标和自己组成一对。

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/two-sum.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(n)

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> lookup;
        for (int i = 0; i < nums.size(); ++i) {
            if (lookup.count(target - nums[i])) {
                return {lookup[target - nums[i]], i};
            }
            lookup[nums[i]] = i;
        }
        return {};
    }
};
```
