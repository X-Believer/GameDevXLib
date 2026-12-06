---
title: "209. 长度最小的子数组"
subtitle: "在全为正数的数组里找和至少为目标值的最短连续段。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Size Subarray Sum","长度最小的子数组","209","minimum-size-subarray-sum","滑动窗口","Sliding window","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/minimum-size-subarray-sum/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在全为正数的数组里找和至少为目标值的最短连续段。

[力扣原题与用例](https://leetcode.cn/problems/minimum-size-subarray-sum/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

右端扩到达标后尽量收左端，收一次就记录一次长度。只有正数才能保证扩张和收缩的方向。

## C++ 实现

```cpp
class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        const size_t n = nums.size();
        size_t left = 0, best = n+1;
        long long sum = 0;
        for (size_t right = 0; right < n; ++right) {
            sum += nums[right];
            // 元素全为正数，向左收缩必会减小和，故逐次记录仍达标的更短区间。
            while (sum >= target) {
                best = min(best,right-left+1);
                sum -= nums[left++];
            }
        }
        return best <= n ? static_cast<int>(best) : 0;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[2,3,1,2,4,3] 的目标值为 7 时，末尾 [4,3] 给出最短长度 2。
