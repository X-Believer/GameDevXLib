---
title: "283. 移动零"
subtitle: "把所有零移到数组末尾，同时保持非零项的相对顺序。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Move Zeroes","移动零","283","move-zeroes","双指针","Two pointers","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/move-zeroes/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/move-zeroes.cpp"}]
---

## 题意

把所有零移到数组末尾，同时保持非零项的相对顺序。

[力扣原题与用例](https://leetcode.cn/problems/move-zeroes/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

写指针指向下一个非零项的位置。扫描时把有效值移到前缀，再让尾部保持或补成零。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/move-zeroes.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int pos = 0;
        for (auto& num : nums) {
            if (num) {
                swap(nums[pos++], num);
            }
        }
    }
};
```
