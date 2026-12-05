---
title: "27. 移除元素"
subtitle: "就地把指定值移出数组的有效前缀，返回其余元素数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Element","移除元素","27","remove-element","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/remove-element/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-element.cpp"}]
---

## 题意

就地把指定值移出数组的有效前缀，返回其余元素数。

[力扣原题与用例](https://leetcode.cn/problems/remove-element/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

题目只检查有效前缀。可以逐项写回保留值；若实现用尾部交换，则被换到当前位置的新值仍需检查。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-element.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int removeElement(vector<int>& nums, int val) {
        int left = 0, right = nums.size();
        while (left < right) {
            if (nums[left] != val) {
                ++left;
            } else {
                swap(nums[left],  nums[--right]);
            }
        }
        return right;
    }
};
```
