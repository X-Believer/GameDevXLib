---
title: "4. 寻找两个正序数组的中位数"
subtitle: "给定两个各自升序的数组，找出合并后序列的中位数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Median of Two Sorted Arrays","寻找两个正序数组的中位数","4","median-of-two-sorted-arrays","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/median-of-two-sorted-arrays/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

给定两个各自升序的数组，找出合并后序列的中位数。

[力扣原题与用例](https://leetcode.cn/problems/median-of-two-sorted-arrays/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

在较短数组上二分切口，另一个切口由左半区应有的元素数决定。两侧满足「所有左值不大于所有右值」时，奇数取左最大，偶数再与右最小求平均。

## C++ 实现

```cpp
class Solution {
public:
    double findMedianSortedArrays(vector<int>& first, vector<int>& second) {
        // 只对短数组二分，另一数组的切口始终落在合法下标内。
        const auto& a = first.size() <= second.size() ? first : second;
        const auto& b = first.size() <= second.size() ? second : first;
        const int p = a.size(), q = b.size(), leftSize = (p + q + 1) / 2;
        int low = 0, high = p;
        while (low <= high) {
            const int i = low + (high - low) / 2;
            const int j = leftSize - i;
            const int aLeft = i ? a[i - 1] : INT_MIN;
            const int aRight = i < p ? a[i] : INT_MAX;
            const int bLeft = j ? b[j - 1] : INT_MIN;
            const int bRight = j < q ? b[j] : INT_MAX;
            // 各数组内部已排序，只需检查两条跨数组的分割条件。
            if (aLeft > bRight) high = i - 1;
            else if (bLeft > aRight) low = i + 1;
            else {
                const double lower = max(aLeft, bLeft);
                if ((p + q) % 2) return lower;
                return (lower + min(aRight, bRight)) / 2;
            }
        }
        return 0;
    }
};
```

时间复杂度为 **O(log(min(m,n)+1))**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

第一组为空、第二组为 [2,4]。空切口仍应参与判断，偶数长度取 2 与 4 的平均值。
