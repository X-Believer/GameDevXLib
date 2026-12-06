---
title: "739. 每日温度"
subtitle: "对每天求还要等几天才会遇到更高温度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Daily Temperatures","每日温度","739","daily-temperatures","栈","Stacks","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/daily-temperatures/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

对每天求还要等几天才会遇到更高温度。

[力扣原题与用例](https://leetcode.cn/problems/daily-temperatures/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

用单调栈保留还没等到答案的下标。当前温度严格更高时弹出旧日并填好距离。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        vector<int> waits(temperatures.size());
        vector<int> pending;
        for (int today = 0; today < static_cast<int>(temperatures.size()); ++today) {
            // 严格升温才有答案。温度相同的日期仍保留在栈上等待。
            while (!pending.empty() && temperatures[today] > temperatures[pending.back()]) {
                const int then = pending.back();
                pending.pop_back();
                waits[then] = today-then;
            }
            pending.push_back(today);
        }
        return waits;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[70,70,71] 中两个 70 分别还需等 2 和 1 天，最后一天没有后续。
