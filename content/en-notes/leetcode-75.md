---
title: "75. Sort Colors"
subtitle: "Sort an array containing only 0, 1, and 2 in place."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sort Colors","颜色分类","75","sort-colors","技巧","Techniques","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/sort-colors/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/sort-colors.cpp"}]
---

## Problem

Sort an array containing only 0, 1, and 2 in place.

[LeetCode problem statement](https://leetcode.com/problems/sort-colors/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Move zeros to the left and twos to the right. Advance the scan only once the current item is classified. A value swapped in from the right is still unclassified.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/sort-colors.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

// Tri-Partition solution.
class Solution {
public:
    void sortColors(vector<int>& nums) {
        static const int target = 1;
        for (int i = 0, left = 0, right = nums.size() - 1; i <= right;) {
            if (nums[i] > target) {
                swap(nums[i], nums[right--]);
            } else {
                if (nums[i] < target) {
                    swap(nums[left++], nums[i]);
                }
                ++i;
            }
        }
    }
};
```
