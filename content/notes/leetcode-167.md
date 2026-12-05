---
title: "167. 两数之和 II - 输入有序数组"
subtitle: "两个下标从 1 开始，在有序数组中找和为目标的两数位置。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Two Sum II - Input Array Is Sorted","两数之和 II - 输入有序数组","167","two-sum-ii-input-array-is-sorted","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/two-sum-ii-input-array-is-sorted.cpp"}]
---

## 题意

两个下标从 1 开始，在有序数组中找和为目标的两数位置。

[力扣原题与用例](https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

左右端取和，太小则左端右移，太大则右端左移。因为数组有序，舍弃的一端与剩余元素配对也无法达到目标。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/two-sum-ii-input-array-is-sorted.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int left = 0, right = numbers.size() - 1;

        while (left != right) {
            const auto sum = numbers[left] + numbers[right];
            if (sum > target) {
                --right;
            } else if (sum < target) {
                ++left;
            } else {
                return {left + 1, right + 1};
            }
        }

        return {0, 0};
    }
};
```
