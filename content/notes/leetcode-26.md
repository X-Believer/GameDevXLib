---
title: "26. 删除有序数组中的重复项"
subtitle: "就地压缩升序数组，让每个不同值在有效前缀只出现一次。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted Array","删除有序数组中的重复项","26","remove-duplicates-from-sorted-array","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/remove-duplicates-from-sorted-array/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

就地压缩升序数组，让每个不同值在有效前缀只出现一次。

[力扣原题与用例](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

已写前缀最后一项就是上一种保留值。读指针只在遇到新值时写入并推进写指针，返回的是有效长度。

## C++ 实现

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int saved = 0;
        for (int value : nums) {
            // 有序输入里，相同值连续出现。有效前缀结尾足以判断这一项是否重复。
            if (saved == 0 || nums[saved - 1] != value) {
                nums[saved] = value;
                ++saved;
            }
        }
        // 返回有效前缀长度，遍历时写指针始终不会追过读指针。
        return saved;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[0,0,1,1,2] 返回 3，前三项依次为 0、1、2。
