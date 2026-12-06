---
title: "33. 搜索旋转排序数组"
subtitle: "在被旋转、无重复的升序数组中查找目标位置。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Search in Rotated Sorted Array","搜索旋转排序数组","33","search-in-rotated-sorted-array","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/search-in-rotated-sorted-array/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在被旋转、无重复的升序数组中查找目标位置。

[力扣原题与用例](https://leetcode.cn/problems/search-in-rotated-sorted-array/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

二分中点后至少一侧有序。用两端点判断目标是否落在那一侧的值域，再舍弃不可能的一半；先处理命中中点，边界就清楚了。

## C++ 实现

```cpp
class Solution {
public:
    int search(vector<int>& nums, int target) {
        int low = 0, high = static_cast<int>(nums.size()) - 1;
        while (low <= high) {
            const int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            // 元素互异，至少一侧连续升序，可以用这侧的端点判断目标是否在其中。
            if (nums[low] <= nums[mid]) {
                if (nums[low] <= target && target < nums[mid]) high = mid - 1;
                else low = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[high]) low = mid + 1;
                else high = mid - 1;
            }
        }
        return -1;
    }
};
```

时间复杂度为 **O(log n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[4,5,6,7,0,1,2] 中找 0，要舍弃左边的有序段，得到下标 4。
