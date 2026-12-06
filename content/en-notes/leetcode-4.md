---
title: "4. Median of Two Sorted Arrays"
subtitle: "Find the median of the combined order of two sorted arrays."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Median of Two Sorted Arrays","寻找两个正序数组的中位数","4","median-of-two-sorted-arrays","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/median-of-two-sorted-arrays/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the median of the combined order of two sorted arrays.

[LeetCode problem statement](https://leetcode.com/problems/median-of-two-sorted-arrays/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Binary-search a cut in the shorter array and derive the other cut from the desired left size. Once every left value is at most every right value, take the left maximum, averaging it with the right minimum for even length.

## C++ implementation

```cpp
class Solution {
public:
    double findMedianSortedArrays(vector<int>& first, vector<int>& second) {
        // Search the shorter array so the implied cut in the other one stays in bounds.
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
            // Both arrays are sorted, leaving only two cross-array ordering checks.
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

Time **O(log(min(m,n)+1))**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Cutting an empty first array alongside [2,4] still yields the middle pair 2 and 4, averaging 3.
