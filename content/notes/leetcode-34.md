---
title: "34. 在排序数组中查找元素的第一个和最后一个位置"
subtitle: "找升序数组中目标首次和末次出现的下标。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find First and Last Position of Element in Sorted Array","在排序数组中查找元素的第一个和最后一个位置","34","find-first-and-last-position-of-element-in-sorted-array","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/find-first-and-last-position-of-element-in-sorted-array.cpp"}]
---

## 题意

找升序数组中目标首次和末次出现的下标。

[力扣原题与用例](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

分别二分第一个不小于目标的位置、以及第一个大于目标的位置。两边界之间就是出现区间，先判断下界是不是目标，才能安全返回末尾减一。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/find-first-and-last-position-of-element-in-sorted-array.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(logn)
// Space: O(1)

class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        const auto start = lower_bound(cbegin(nums), cend(nums), target);
        const auto end = upper_bound(cbegin(nums), cend(nums), target);
        if (start != cend(nums) && *start == target) {
            return {static_cast<int>(start - cbegin(nums)),
                    static_cast<int>(end - cbegin(nums) - 1)};
        }
        return {-1, -1};
    }
};
```
