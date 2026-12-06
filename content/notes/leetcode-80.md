---
title: "80. 删除有序数组中的重复项 II"
subtitle: "就地压缩有序数组，使每个值在有效前缀最多保留两次。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted Array II","删除有序数组中的重复项 II","80","remove-duplicates-from-sorted-array-ii","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/remove-duplicates-from-sorted-array-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

就地压缩有序数组，使每个值在有效前缀最多保留两次。

[力扣原题与用例](https://leetcode.cn/problems/remove-duplicates-from-sorted-array-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

当写入长度至少为 2 时，把新元素与有效前缀倒数第二个比较。若相同，写入会出现第三份；否则可以安全追加。

## C++ 实现

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int count = 0;
        for (int n : nums) {
            // 有效前缀倒数第二项若等于新值，倒数第一项也必相同，再写便是第三次。
            if (count < 2 || nums[count - 2] != n) nums[count++] = n;
        }
        return count;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,1,1,2,2,2] 的有效前缀是 [1,1,2,2]，长度为 4。
