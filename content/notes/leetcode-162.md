---
title: "162. 寻找峰值"
subtitle: "找一个严格高于相邻项的峰值下标，数组两端外侧视作负无穷。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find Peak Element","寻找峰值","162","find-peak-element","二分查找","Binary search","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-peak-element/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/find-peak-element.cpp"}]
---

## 题意

找一个严格高于相邻项的峰值下标，数组两端外侧视作负无穷。

[力扣原题与用例](https://leetcode.cn/problems/find-peak-element/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

比较中点和下一项，上坡则在右侧保留一个可能的峰，下坡则在左侧含中点保留峰。题目给出的相邻不等条件避免了平台。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/find-peak-element.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(logn)
// Space: O(1)

class Solution {
public:
    int findPeakElement(vector<int>& nums) {
        int left = 0, right = nums.size() - 1;

        while (left < right) {
            const auto mid = left + (right - left) / 2;
            if (nums[mid] > nums[mid + 1]) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }
};
```
