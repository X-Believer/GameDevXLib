---
title: "283. 移动零"
subtitle: "把所有零移到数组末尾，同时保持非零项的相对顺序。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Move Zeroes","移动零","283","move-zeroes","双指针","Two pointers","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/move-zeroes/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

把所有零移到数组末尾，同时保持非零项的相对顺序。

[力扣原题与用例](https://leetcode.cn/problems/move-zeroes/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

写指针指向下一个非零项的位置。扫描时把有效值移到前缀，再让尾部保持或补成零。

## C++ 实现

```cpp
class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        size_t write = 0;
        for (int value : nums) {
            // 顺着扫描顺序密排非零值，保住它们的原始先后关系。
            if (value) nums[write++] = value;
        }
        // 未写入的尾部仍可能有重复的旧值，统一填成零。
        fill(nums.begin()+write,nums.end(),0);
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[0,3,0,1,0] 要保留 3 在 1 前面，得到 [3,1,0,0,0]。
