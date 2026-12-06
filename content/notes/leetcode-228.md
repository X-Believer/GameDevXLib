---
title: "228. 汇总区间"
subtitle: "把升序无重复数组压成若干覆盖连续整数的区间。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Summary Ranges","汇总区间","228","summary-ranges","区间","Intervals","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/summary-ranges/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把升序无重复数组压成若干覆盖连续整数的区间。

[力扣原题与用例](https://leetcode.cn/problems/summary-ranges/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

维护当前段的首尾，遇到断点便结束一段。求相邻差值时放宽整数类型，避免边界溢出。

## C++ 实现

```cpp
class Solution {
public:
    vector<string> summaryRanges(vector<int>& nums) {
        vector<string> result;
        for (size_t begin = 0; begin < nums.size();) {
            size_t end = begin;
            // 进行加一比较前扩到 long long，可安全容纳整数上界及其后继。
            while (end+1 < nums.size() && static_cast<long long>(nums[end])+1 == nums[end+1]) ++end;
            string range = to_string(nums[begin]);
            if (end != begin) range += "->" + to_string(nums[end]);
            result.push_back(move(range));
            begin = end+1;
        }
        return result;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[-2,-1,1,2,4] 的断点在 -1、2 后面，输出 -2→-1、1→2 和 4。
