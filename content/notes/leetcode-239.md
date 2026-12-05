---
title: "239. 滑动窗口最大值"
subtitle: "输出每个宽度为 K 的窗口里的最大值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sliding Window Maximum","滑动窗口最大值","239","sliding-window-maximum","子串","Substrings","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/sliding-window-maximum/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/sliding-window-maximum.cpp"}]
---

## 题意

输出每个宽度为 K 的窗口里的最大值。

[力扣原题与用例](https://leetcode.cn/problems/sliding-window-maximum/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

双端队列存下标，值从头到尾单调下降。入队前剔除被新值压过的队尾，取最大前移走越界的队首。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/sliding-window-maximum.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(k)

class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        vector<int> result;
        deque<int> dq;
        for (int i = 0; i < nums.size(); ++i) {
            if (!dq.empty() && i - dq.front() == k) {
                dq.pop_front();
            }
            while (!dq.empty() && nums[dq.back()] <= nums[i]) {
                dq.pop_back();
            }
            dq.emplace_back(i);
            if (i >= k - 1) {
                result.emplace_back(nums[dq.front()]);
            }
        }
        return result;
    }
};
```
