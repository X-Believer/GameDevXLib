---
title: "239. 滑动窗口最大值"
subtitle: "输出每个宽度为 K 的窗口里的最大值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sliding Window Maximum","滑动窗口最大值","239","sliding-window-maximum","子串","Substrings","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/sliding-window-maximum/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

输出每个宽度为 K 的窗口里的最大值。

[力扣原题与用例](https://leetcode.cn/problems/sliding-window-maximum/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

双端队列存下标，值从头到尾单调下降。入队前剔除被新值压过的队尾，取最大前移走越界的队首。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> candidates;
        vector<int> result;
        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            if (!candidates.empty() && candidates.front() <= i-k) candidates.pop_front();
            // 新项比队尾更大或相等，又会在窗口里停得更久，旧项可以提前移除。
            while (!candidates.empty() && nums[candidates.back()] <= nums[i]) candidates.pop_back();
            candidates.push_back(i);
            if (i+1 >= k) result.push_back(nums[candidates.front()]);
        }
        return result;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(k)**，返回结果的空间另计。

## 用例走读

[4,4,1,2] 用宽度 2 滑动，两个相等的 4 不会干扰过期判断，结果 [4,4,2]。
