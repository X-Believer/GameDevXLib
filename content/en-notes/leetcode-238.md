---
title: "238. Product of Array Except Self"
subtitle: "Return the product of every array element except the one at each position, without division."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Product of Array Except Self","除了自身以外数组的乘积","238","product-of-array-except-self","普通数组","Arrays","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/product-of-array-except-self/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Return the product of every array element except the one at each position, without division.

[LeetCode problem statement](https://leetcode.com/problems/product-of-array-except-self/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Write the left prefix products, then multiply in a running suffix product. Zeros need no separate branch.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        vector<int> answer(nums.size());
        int prefix = 1;
        for (size_t i = 0; i < nums.size(); ++i) {
            // Write the prefix before including nums[i], keeping its own value out of its entry.
            answer[i] = prefix;
            prefix *= nums[i];
        }
        int suffix = 1;
        for (size_t i = nums.size(); i-- > 0;) {
            answer[i] *= suffix;
            suffix *= nums[i];
        }
        return answer;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

In [2,0,3], only the zero's own position yields a nonzero product, giving [0,6,0].
