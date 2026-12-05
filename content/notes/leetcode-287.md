---
title: "287. 寻找重复数"
subtitle: "数组的值都能当作下标，找出重复出现的数，不修改输入。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find the Duplicate Number","寻找重复数","287","find-the-duplicate-number","技巧","Techniques","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-the-duplicate-number/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/find-the-duplicate-number.cpp"}]
---

## 题意

数组的值都能当作下标，找出重复出现的数，不修改输入。

[力扣原题与用例](https://leetcode.cn/problems/find-the-duplicate-number/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

把每个值视为后继下标。快慢指针找环，第二次等速相遇定位入口，也就是两个位置共同指向的重复值。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/find-the-duplicate-number.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

// Two pointers method, same as Linked List Cycle II.
class Solution {
public:
    int findDuplicate(vector<int>& nums) {
        int slow = nums[0];
        int fast = nums[nums[0]];
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[nums[fast]];
        }

        fast = 0;
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
};
```
