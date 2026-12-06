---
title: "502. IPO"
subtitle: "在资本门槛和项目数量有限的条件下，让完成项目后的资本最高。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["IPO","IPO","502","ipo","堆","Heaps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/ipo/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在资本门槛和项目数量有限的条件下，让完成项目后的资本最高。

[力扣原题与用例](https://leetcode.cn/problems/ipo/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按所需资本推进，把当前可接的项目利润放进大顶堆。每轮选利润最高者，会给后续开放最多选择。

## C++ 实现

```cpp
class Solution {
public:
    int findMaximizedCapital(int k, int capital, vector<int>& profits, vector<int>& required) {
        vector<pair<int,int>> projects;
        for (size_t i = 0; i < profits.size(); ++i) projects.emplace_back(required[i],profits[i]);
        sort(projects.begin(),projects.end());
        priority_queue<int> eligible;
        size_t next = 0;
        for (int attempt = 0; attempt < k; ++attempt) {
            // 本轮新达到门槛的项目进大顶堆，已入堆的项目不会丢失资格。
            while (next < projects.size() && projects[next].first <= capital) eligible.push(projects[next++].second);
            if (eligible.empty()) break;
            // 此时选利润最高的可做项目，为下一轮保留最多资本。
            capital += eligible.top();
            eligible.pop();
        }
        return capital;
    }
};
```

时间复杂度为 **O((n+k) log(n+1))**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

初始资本 0，只能先做收益为 1 的项目，到账后才能选择门槛 1、收益 3 的项目，最终为 4。
