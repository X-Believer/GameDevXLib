---
title: "135. 分发糖果"
subtitle: "让评分较高的相邻孩子拿更多糖，每人至少一颗，求最小总量。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Candy","分发糖果","135","candy","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/candy/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

让评分较高的相邻孩子拿更多糖，每人至少一颗，求最小总量。

[力扣原题与用例](https://leetcode.cn/problems/candy/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

正向扫描先按左邻限制给糖。逆向遇到评分从左向右下降的位置，再要求当前孩子至少比右邻多拿一个。逆序此时已经决定了右邻的糖数。取两种要求的较大值，之前满足的左侧限制也能保住。

## C++ 实现

```cpp
class Solution {
public:
    int candy(vector<int>& ratings) {
        const int n = ratings.size();
        vector<int> required(n,1);
        // 正向遍历给出每人满足左邻要求的最低糖果数。
        for (int i = 1; i < n; ++i)
            if (ratings[i] > ratings[i-1]) required[i] = required[i-1] + 1;
        // 逆向扫描时，右邻已经满足它自己的两侧限制，可以直接作为比较基准。
        for (int i = n-2; i >= 0; --i)
            if (ratings[i] > ratings[i+1]) required[i] = max(required[i],required[i+1]+1);
        return accumulate(required.begin(),required.end(),0);
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[1,3,2,1] 可分为 [1,3,2,1] 份糖果，高峰处要同时满足两侧，共 7 份。
