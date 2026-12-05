---
title: "41. 缺失的第一个正数"
subtitle: "在线性时间和额外常量空间下，找最小的缺失正整数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["First Missing Positive","缺失的第一个正数","41","first-missing-positive","普通数组","Arrays","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/first-missing-positive/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/first-missing-positive.cpp"}]
---

## 题意

在线性时间和额外常量空间下，找最小的缺失正整数。

[力扣原题与用例](https://leetcode.cn/problems/first-missing-positive/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

长度 n 限定答案在 1 至 n+1。用数组本身当编号表，把合法值 x 放到 x−1；重复值已在目标位时必须停交换，再找第一个位置和值不符的下标。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/first-missing-positive.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        for (int i = 0; i < size(nums); ++i) {
            while (1 <= nums[i] && nums[i] <= size(nums) && nums[nums[i] - 1] != nums[i]) {
                swap(nums[nums[i] - 1], nums[i]);
            }
        }
        for (int i = 0; i < size(nums); ++i) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }
        return size(nums) + 1;
    }
};
```
