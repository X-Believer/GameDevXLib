---
title: "347. Top K Frequent Elements"
subtitle: "Return K distinct values with the largest frequencies."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Top K Frequent Elements","前 K 个高频元素","347","top-k-frequent-elements","堆","Heaps","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/top-k-frequent-elements/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Return K distinct values with the largest frequencies.

[LeetCode problem statement](https://leetcode.com/problems/top-k-frequent-elements/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Count values, place them in frequency buckets, and scan from the highest bucket downward.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int,int> count;
        for (int value : nums) ++count[value];
        vector<vector<int>> buckets(nums.size()+1);
        // Frequencies range up to the input length and can index buckets directly.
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

Time **O(n) expected**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

The two most frequent values in [4,4,4,2,2,3] are 4 and 2.
