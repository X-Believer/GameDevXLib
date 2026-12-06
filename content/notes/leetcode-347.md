---
title: "347. 前 K 个高频元素"
subtitle: "找出出现次数最高的 K 个不同整数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Top K Frequent Elements","前 K 个高频元素","347","top-k-frequent-elements","堆","Heaps","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/top-k-frequent-elements/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

找出出现次数最高的 K 个不同整数。

[力扣原题与用例](https://leetcode.cn/problems/top-k-frequent-elements/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

先数每个值，再根据频次放进桶。次数不会超过输入长度，因此可以倒序扫桶而不用按值排序。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int,int> count;
        for (int value : nums) ++count[value];
        vector<vector<int>> buckets(nums.size()+1);
        // 频次范围只到数组长度，可直接当作桶下标，无需比较不同值的排序。
        for (const auto& [value,frequency] : count) buckets[frequency].push_back(value);
        vector<int> answer;
        for (int i = static_cast<int>(buckets.size())-1; i > 0; --i) {
            for (int value : buckets[i]) {
                answer.push_back(value);
                if (static_cast<int>(answer.size()) == k) return answer;
            }
        }
        return answer;
    }
};
```

时间复杂度为 **O(n)（平均）**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[4,4,4,2,2,3] 的前两个高频项是 4 和 2。
