---
title: "918. 环形子数组的最大和"
subtitle: "在环形数组求非空连续段最大和，每个元素最多使用一次。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Sum Circular Subarray","环形子数组的最大和","918","maximum-sum-circular-subarray","Kadane 算法","Kadane's algorithm","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/maximum-sum-circular-subarray/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximum-sum-circular-subarray.cpp"}]
---

## 题意

在环形数组求非空连续段最大和，每个元素最多使用一次。

[力扣原题与用例](https://leetcode.cn/problems/maximum-sum-circular-subarray/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

直线内的候选用 Kadane；跨边界则用总和减去最小连续段。整段最小值若使补集为空，仍需返回合法的非空最大段。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximum-sum-circular-subarray.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int maxSubarraySumCircular(vector<int>& A) {
        int total = 0;
        int max_sum = numeric_limits<int>::min(), cur_max = 0;
        int min_sum = numeric_limits<int>::max(), cur_min = 0;
        for (const auto& a : A) {
            cur_max = max(cur_max + a, a);
            max_sum = max(max_sum, cur_max);
            cur_min = min(cur_min + a, a);
            min_sum = min(min_sum, cur_min);
            total += a;
        }
        return max_sum >= 0 ? max(max_sum, total - min_sum) : max_sum;
    }
};
```
