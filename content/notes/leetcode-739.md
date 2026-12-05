---
title: "739. 每日温度"
subtitle: "对每天求还要等几天才会遇到更高温度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Daily Temperatures","每日温度","739","daily-temperatures","栈","Stacks","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/daily-temperatures/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/daily-temperatures.cpp"}]
---

## 题意

对每天求还要等几天才会遇到更高温度。

[力扣原题与用例](https://leetcode.cn/problems/daily-temperatures/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

用单调栈保留还没等到答案的下标。当前温度严格更高时弹出旧日并填好距离。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/daily-temperatures.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(n)

class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        vector<int> result(temperatures.size());
        stack<int> stk;
        for (int i = 0; i < temperatures.size(); ++i) {
            while (!stk.empty() &&
                   temperatures[stk.top()] < temperatures[i]) {
                const auto idx = stk.top(); stk.pop();
                result[idx] = i - idx;
            }
            stk.emplace(i);
        }
        return result;
    }
};
```
