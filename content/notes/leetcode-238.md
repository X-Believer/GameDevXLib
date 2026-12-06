---
title: "238. 除了自身以外数组的乘积"
subtitle: "为每个位置返回除该元素之外的乘积，不用除法。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Product of Array Except Self","除了自身以外数组的乘积","238","product-of-array-except-self","普通数组","Arrays","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/product-of-array-except-self/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

为每个位置返回除该元素之外的乘积，不用除法。

[力扣原题与用例](https://leetcode.cn/problems/product-of-array-except-self/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

先将左侧乘积写入结果，再从右到左乘右侧累积值。零元素自然参与，两次遍历无须单列分支。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        vector<int> answer(nums.size());
        int prefix = 1;
        for (size_t i = 0; i < nums.size(); ++i) {
            // 写入时 prefix 只含 i 左侧，乘入 nums[i] 后再移到下一项。
            answer[i] = prefix;
            prefix *= nums[i];
        }
        int suffix = 1;
        for (size_t i = nums.size(); i-- > 0;) {
            answer[i] *= suffix;
            suffix *= nums[i];
        }
        return answer;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[2,0,3] 只有零所在位置能得到非零积，结果为 [0,6,0]。
