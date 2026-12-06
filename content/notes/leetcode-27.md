---
title: "27. 移除元素"
subtitle: "就地把指定值移出数组的有效前缀，返回其余元素数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Element","移除元素","27","remove-element","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/remove-element/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

就地把指定值移出数组的有效前缀，返回其余元素数。

[力扣原题与用例](https://leetcode.cn/problems/remove-element/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

使用读写两个位置处理同一个数组。遇见要保留的值就写到有效前缀的末端，遇见待删除值则继续扫描。写入位置不会超过当前读取位置，所以原地操作也不会破坏还未访问的项。

## C++ 实现

```cpp
class Solution {
public:
    int removeElement(vector<int>& nums, int value) {
        int next = 0;
        for (const int item : nums) {
            // next 指向有效前缀之后的第一个位置，只为需要保留的项推进。
            if (item != value) nums[next++] = item;
        }
        // 数组尾部内容无需清空，调用方只读取这段新前缀。
        return next;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

在 [3,2,2,3] 中移除 3，返回长度 2，前缀是 [2,2]。
