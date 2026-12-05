---
title: "152. 乘积最大子数组"
subtitle: "求非空连续子数组的最大乘积。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Product Subarray","乘积最大子数组","152","maximum-product-subarray","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/maximum-product-subarray/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximum-product-subarray.cpp"}]
---

## 题意

求非空连续子数组的最大乘积。

[力扣原题与用例](https://leetcode.cn/problems/maximum-product-subarray/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

负数会互换最大和最小的角色，因此同时维护以当前元素结尾的两个极值。与当前元素单独开段的结果也要比较，零可以把旧乘积截断。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximum-product-subarray.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int result = numeric_limits<int>::min();
        int curr_min = 1, curr_max = 1;
        for (const auto& num : nums) {
            tie(curr_min, curr_max) = pair(min({num, curr_min * num, curr_max * num}),
                                           max({num, curr_min * num, curr_max * num}));
            result = max(result, curr_max);
        }
        return result;
    }
};
```
