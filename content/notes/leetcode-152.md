---
title: "152. 乘积最大子数组"
subtitle: "求非空连续子数组的最大乘积。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Product Subarray","乘积最大子数组","152","maximum-product-subarray","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/maximum-product-subarray/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

求非空连续子数组的最大乘积。

[力扣原题与用例](https://leetcode.cn/problems/maximum-product-subarray/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

负数会互换最大和最小的角色，因此同时维护以当前元素结尾的两个极值。与当前元素单独开段的结果也要比较，零可以把旧乘积截断。

## C++ 实现

```cpp
class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int high = nums.front(), low = high, best = high;
        for (size_t i = 1; i < nums.size(); ++i) {
            const int value = nums[i];
            // 负数会反转乘积顺序，上一轮最小值可能提供本轮最大值。
            const int first = high * value, second = low * value;
            high = max({value,first,second});
            low = min({value,first,second});
            best = max(best,high);
        }
        return best;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[-2,3,-4] 中，两次负号翻转让整个区间的乘积达到 24。
