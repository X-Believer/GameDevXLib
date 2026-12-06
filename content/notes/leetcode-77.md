---
title: "77. 组合"
subtitle: "从 1 到 n 中选 k 个数，列出所有组合。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Combinations","组合","77","combinations","回溯","Backtracking","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/combinations/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

从 1 到 n 中选 k 个数，列出所有组合。

[力扣原题与用例](https://leetcode.cn/problems/combinations/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用严格递增的选择顺序表达无序组合。递归时若剩余候选数少于空位，就无需继续，迭代做法也可按字典序推进组合。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<int>> combine(int n, int k) {
        vector<vector<int>> result;
        vector<int> path;
        auto choose = [&](auto&& self, int next, int left) -> void {
            if (!left) {
                result.push_back(path);
                return;
            }
            // i 后面至少还需要 left-1 个数，所以 i 的上限是 n-left+1。
            for (int i = next; i <= n - left + 1; ++i) {
                path.push_back(i);
                self(self, i + 1, left - 1);
                path.pop_back();
            }
        };
        choose(choose, 1, k);
        return result;
    }
};
```

时间复杂度为 **O(k·C(n,k))**，额外空间为 **O(k)**，返回结果的空间另计。 C(n,k) 是结果条数，每条结果复制 k 个整数。

## 用例走读

从 1 到 4 取两个数有六种组合，最后一组为 [3,4]。
