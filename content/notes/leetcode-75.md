---
title: "75. 颜色分类"
subtitle: "原地将只含 0、1、2 的数组排序。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sort Colors","颜色分类","75","sort-colors","技巧","Techniques","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/sort-colors/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/sort-colors.cpp"}]
---

## 题意

原地将只含 0、1、2 的数组排序。

[力扣原题与用例](https://leetcode.cn/problems/sort-colors/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

把 0 和 2 分别归到两端，扫描指针只在当前值已确定后推进。尤其是从右端换回的数字尚未分类，必须留在当前位置重新看。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/sort-colors.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
