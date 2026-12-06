---
title: "31. 下一个排列"
subtitle: "把排列就地改成字典序下一项，若已最大则回到最小项。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Next Permutation","下一个排列","31","next-permutation","技巧","Techniques","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/next-permutation/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

把排列就地改成字典序下一项，若已最大则回到最小项。

[力扣原题与用例](https://leetcode.cn/problems/next-permutation/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

从右找第一个能增大的位置，再从下降后缀找大于它的最小值做交换。最后把后缀反转成升序，保证增加的幅度最小。

## C++ 实现

```cpp
class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        int pivot = static_cast<int>(nums.size()) - 2;
        // 从右扫描到第一处上升。它右侧已是当前素材能拼出的最大排列。
        while (pivot >= 0 && nums[pivot] >= nums[pivot + 1]) --pivot;
        if (pivot >= 0) {
            int successor = nums.size() - 1;
            // 从尾部找最小且严格更大的数，令前缀增量最小。
            while (nums[successor] <= nums[pivot]) --successor;
            swap(nums[pivot], nums[successor]);
        }
        // 交换后缀仍降序，反转即可得到新的最小尾部。
        reverse(nums.begin() + pivot + 1, nums.end());
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,3,2] 的下一个排列是 [2,1,3]，升高首项后必须反转旧尾部。
