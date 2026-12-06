---
title: "75. Sort Colors"
subtitle: "Sort an array containing only 0, 1, and 2 in place."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sort Colors","颜色分类","75","sort-colors","技巧","Techniques","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/sort-colors/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Sort an array containing only 0, 1, and 2 in place.

[LeetCode problem statement](https://leetcode.com/problems/sort-colors/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Move zeros to the left and twos to the right. Advance the scan only once the current item is classified. A value swapped in from the right is still unclassified.

## C++ implementation

```cpp
class Solution {
public:
    void sortColors(vector<int>& nums) {
        size_t zeroEnd = 0, scan = 0, twoBegin = nums.size();
        // The unclassified range is [scan,twoBegin), with zeros and twos fixed outside it.
        while (scan < twoBegin) {
            if (nums[scan] == 0) swap(nums[zeroEnd++], nums[scan++]);
            else if (nums[scan] == 2) {
                // The right-side replacement is still unclassified, so keep scan in place.
                swap(nums[scan], nums[--twoBegin]);
            } else ++scan;
        }
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

In [2,0,1], the first swap brings a 1 to the front. Recheck it and finish at [0,1,2].
