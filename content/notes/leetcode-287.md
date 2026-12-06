---
title: "287. 寻找重复数"
subtitle: "数组的值都能当作下标，找出重复出现的数，不修改输入。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find the Duplicate Number","寻找重复数","287","find-the-duplicate-number","技巧","Techniques","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-the-duplicate-number/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

数组的值都能当作下标，找出重复出现的数，不修改输入。

[力扣原题与用例](https://leetcode.cn/problems/find-the-duplicate-number/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

把数组值当作下一个下标，0 的后继一定不为 0，因此起点在环外。沿后继走到环的第一点时，至少有「从环外进入」和「从环内回绕」两条入边，那个值必是重复项。快慢指针第一次会合后，从下标 0 和会合处等速向前，第二次会合落在入口。

## C++ 实现

```cpp
class Solution {
public:
    int findDuplicate(vector<int>& nums) {
        int slow = 0, fast = 0;
        // nums[i] 都是合法后继下标。0 没有入边，进入环的位置就是有两个来路的重复值。
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);
        for (int fromStart = 0; ; fromStart = nums[fromStart], slow = nums[slow])
            if (fromStart == slow) return fromStart;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,3,4,2,2] 顺着下标从 0 出发会在值 2 处进入 2→4→2 的环。
