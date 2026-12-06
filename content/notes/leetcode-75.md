---
title: "75. 颜色分类"
subtitle: "原地将只含 0、1、2 的数组排序。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sort Colors","颜色分类","75","sort-colors","技巧","Techniques","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/sort-colors/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

原地将只含 0、1、2 的数组排序。

[力扣原题与用例](https://leetcode.cn/problems/sort-colors/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

把 0 和 2 分别归到两端，扫描指针只在当前值已确定后推进。尤其是从右端换回的数字尚未分类，必须留在当前位置重新看。

## C++ 实现

```cpp
class Solution {
public:
    void sortColors(vector<int>& nums) {
        size_t zeroEnd = 0, scan = 0, twoBegin = nums.size();
        // 未分类区间是 [scan,twoBegin)，两端外侧的 0 和 2 已经就位。
        while (scan < twoBegin) {
            if (nums[scan] == 0) swap(nums[zeroEnd++], nums[scan++]);
            else if (nums[scan] == 2) {
                // 从右边换回来的值还没检查，保持 scan 在原位。
                swap(nums[scan], nums[--twoBegin]);
            } else ++scan;
        }
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[2,0,1] 第一次交换会把 1 换到开头，重新检查后应得到 [0,1,2]。
