---
title: "78. Subsets"
subtitle: "Enumerate all subsets of distinct input values."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Subsets","子集","78","subsets","回溯","Backtracking","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/subsets/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Enumerate all subsets of distinct input values.

[LeetCode problem statement](https://leetcode.com/problems/subsets/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Each value has a take-or-skip decision. A mask can encode the choices directly, or backtracking can maintain a path. Taking no values produces the empty subset.

## C++ implementation

```cpp
class Solution {
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        vector<vector<int>> result;
        vector<int> path;
        auto choose = [&](auto&& self, size_t first) -> void {
            // Every visited path is a subset, including the empty subset at the root.
            result.push_back(path);
            for (size_t i = first; i < nums.size(); ++i) {
                path.push_back(nums[i]);
                // Continue at larger indices to give each subset exactly one construction path.
                self(self, i + 1);
                path.pop_back();
            }
        };
        choose(choose, 0);
        return result;
    }
};
```

Time **O(n·2ⁿ)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

[1,2] gives four subsets including the empty subset and both singletons.
