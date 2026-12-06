---
title: "219. 存在重复元素 II"
subtitle: "判断相同的两个数是否出现在下标距离至多 K 的位置。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Contains Duplicate II","存在重复元素 II","219","contains-duplicate-ii","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/contains-duplicate-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断相同的两个数是否出现在下标距离至多 K 的位置。

[力扣原题与用例](https://leetcode.cn/problems/contains-duplicate-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

为每个值保留最近下标。若它也离当前位置太远，更早的位置就更不可能满足。

## C++ 实现

```cpp
class Solution {
public:
    bool containsNearbyDuplicate(vector<int>& nums, int k) {
        unordered_map<int,int> recent;
        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            auto where = recent.find(nums[i]);
            // 当前值最近一次出现的下标最有希望满足距离限制，检查后即可覆盖它。
            if (where != recent.end() && i-where->second <= k) return true;
            recent[nums[i]] = i;
        }
        return false;
    }
};
```

时间复杂度为 **O(n)（平均）**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[1,2,1] 只有一对重复，相差两格。k 为 2 时成立，k 为 1 时不成立。
