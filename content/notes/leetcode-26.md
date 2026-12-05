---
title: "26. 删除有序数组中的重复项"
subtitle: "就地压缩升序数组，让每个不同值在有效前缀只出现一次。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted Array","删除有序数组中的重复项","26","remove-duplicates-from-sorted-array","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/remove-duplicates-from-sorted-array/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-duplicates-from-sorted-array.cpp"}]
---

## 题意

就地压缩升序数组，让每个不同值在有效前缀只出现一次。

[力扣原题与用例](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

已写前缀最后一项就是上一种保留值。读指针只在遇到新值时写入并推进写指针，返回的是有效长度。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-duplicates-from-sorted-array.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int last = -1;
        for (const auto& num : nums) {
            if (last == -1 || nums[last] != num) {
                nums[++last] = num;
            }
        }
        return last + 1;
    }
};
```
