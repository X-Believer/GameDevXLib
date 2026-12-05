---
title: "560. 和为 K 的子数组"
subtitle: "统计和等于 K 的连续子数组数量。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Subarray Sum Equals K","和为 K 的子数组","560","subarray-sum-equals-k","子串","Substrings","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/subarray-sum-equals-k/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/subarray-sum-equals-k.cpp"}]
---

## 题意

统计和等于 K 的连续子数组数量。

[力扣原题与用例](https://leetcode.cn/problems/subarray-sum-equals-k/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

当前前缀和减 K 就是所需的历史前缀。先查频次再登记当前值，并为下标零之前放一个值为零的计数。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/subarray-sum-equals-k.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(n)

class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        auto result{0};
        auto accumulated_sum{0};
        unordered_map<int, int> lookup;
        ++lookup[0];
        for (const auto& num : nums) {
            accumulated_sum += num;
            result += lookup[accumulated_sum - k];
            ++lookup[accumulated_sum];
        }
        return result;
    }
};
```
