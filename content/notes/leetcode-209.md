---
title: "209. 长度最小的子数组"
subtitle: "在全为正数的数组里找和至少为目标值的最短连续段。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Size Subarray Sum","长度最小的子数组","209","minimum-size-subarray-sum","滑动窗口","Sliding window","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/minimum-size-subarray-sum/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/minimum-size-subarray-sum.cpp"}]
---

## 题意

在全为正数的数组里找和至少为目标值的最短连续段。

[力扣原题与用例](https://leetcode.cn/problems/minimum-size-subarray-sum/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

右端扩到达标后尽量收左端，收一次就记录一次长度。只有正数才能保证扩张和收缩的方向。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/minimum-size-subarray-sum.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

// Sliding window solution.
class Solution {
public:
    int minSubArrayLen(int s, vector<int>& nums) {
        int start = -1, sum = 0, min_size = numeric_limits<int>::max();
        for (int i = 0; i < nums.size(); ++i) {
            sum += nums[i];
            while (sum >= s) {
                min_size = min(min_size, i - start);
                sum -= nums[++start];
            }
        }
        if (min_size == numeric_limits<int>::max()) {
            return 0;
        }
        return min_size;
    }
};
```
