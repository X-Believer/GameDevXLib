---
title: "15. 三数之和"
subtitle: "找出和为零的所有不同三元组，结果按值去重。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["3Sum","三数之和","15","3sum","双指针","Two pointers","双指针","Two pointers","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/3sum/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

找出和为零的所有不同三元组，结果按值去重。

[力扣原题与用例](https://leetcode.cn/problems/3sum/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

排序后固定第一个数，在右侧用双指针调整和。当命中时跳过两侧相同值，外层也跳过已使用的固定值，去重就发生在搜索过程中。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> result;
        const int n = nums.size();
        for (int i = 0; i + 2 < n && nums[i] <= 0; ++i) {
            if (i && nums[i] == nums[i - 1]) continue;
            int left = i + 1, right = n - 1;
            while (left < right) {
                const long long sum = static_cast<long long>(nums[i]) + nums[left] + nums[right];
                // 排序保证移动左端只会让和增大，移动右端只会让和减小。
                if (sum < 0) ++left;
                else if (sum > 0) --right;
                else {
                    result.push_back({nums[i], nums[left], nums[right]});
                    const int a = nums[left], b = nums[right];
                    // 记住刚命中的值，跳过相同值，避免写出同一组三元组。
                    while (left < right && nums[left] == a) ++left;
                    while (left < right && nums[right] == b) --right;
                }
            }
        }
        return result;
    }
};
```

时间复杂度为 **O(n²)**，额外空间为 **O(log n)**，返回结果的空间另计。

## 用例走读

[0,0,0,0] 有多个下标组合，结果里只能出现一次 [0,0,0]。
