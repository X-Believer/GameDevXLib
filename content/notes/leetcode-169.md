---
title: "169. 多数元素"
subtitle: "找出现次数超过数组长度一半的元素。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Majority Element","多数元素","169","majority-element","技巧","Techniques","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/majority-element/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

找出现次数超过数组长度一半的元素。

[力扣原题与用例](https://leetcode.cn/problems/majority-element/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

Boyer–Moore 计票把不同的值两两抵消，多数值无论怎么配对都会有剩余。若变体没有保证多数存在，候选还需重新计数验证。

## C++ 实现

```cpp
class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int candidate = 0, balance = 0;
        for (int value : nums) {
            // 归零表示旧候选已和同样数量的异值抵消，新的一段可以另选候选。
            if (!balance) candidate = value;
            balance += candidate == value ? 1 : -1;
        }
        return candidate;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[2,1,1,2,2] 中初始候选会被抵消，剩下的多数仍是 2。
