---
title: "128. 最长连续序列"
subtitle: "无序数组中求按值连续的一串整数的最长长度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Consecutive Sequence","最长连续序列","128","longest-consecutive-sequence","哈希","Hashing","哈希表","Hash maps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/longest-consecutive-sequence/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/longest-consecutive-sequence.cpp"}]
---

## 题意

无序数组中求按值连续的一串整数的最长长度。

[力扣原题与用例](https://leetcode.cn/problems/longest-consecutive-sequence/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把值放入集合，只从没有前驱 x−1 的 x 开始向上走。重复输入自然去重，每段只启动一次，避免从段内每个位置重新计数。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/longest-consecutive-sequence.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(n)

class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        // unprocessed_entries records the existence of each entry in num.
        unordered_set<int> unprocessed_entries;
        for (const auto& num : nums) {
            unprocessed_entries.emplace(num);
        }

        int max_interval_size = 0;
        while (!unprocessed_entries.empty()) {
            int num = *unprocessed_entries.begin();
            unprocessed_entries.erase(num);

            // Finds the lower bound of the largest range containing a.
            int lower_bound = num - 1;
            while (unprocessed_entries.count(lower_bound)) {
                unprocessed_entries.erase(lower_bound);
                --lower_bound;
            }

            // Finds the upper bound of the largest range containing a.
            int upper_bound = num + 1;
            while (unprocessed_entries.count(upper_bound)) {
                unprocessed_entries.erase(upper_bound);
                ++upper_bound;
            }
            max_interval_size =
            max(max_interval_size, upper_bound - lower_bound - 1);
        }
        return max_interval_size;
    }
};
```
