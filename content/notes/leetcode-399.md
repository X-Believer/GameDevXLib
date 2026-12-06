---
title: "399. 除法求值"
subtitle: "根据已知变量比值回答若干除法查询。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Evaluate Division","除法求值","399","evaluate-division","图","Graphs","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/evaluate-division/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

根据已知变量比值回答若干除法查询。

[力扣原题与用例](https://leetcode.cn/problems/evaluate-division/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把已知比值建成带权图，a/b 是一条从 a 指向 b 的边，b/a 用它的倒数。查询时从分子出发做宽度优先搜索，队列项携带从起点到当前变量累乘得到的比值。遇到分母即可返回。变量未出现或它们位于不同分量时，题目给出的条件不足以求出这个比值。

## C++ 实现

```cpp
class Solution {
public:
    vector<double> calcEquation(vector<vector<string>>& equations, vector<double>& values,
                                vector<vector<string>>& queries) {
        unordered_map<string,vector<pair<string,double>>> graph;
        for (size_t i = 0; i < equations.size(); ++i) {
            const auto& a = equations[i][0];
            const auto& b = equations[i][1];
            // 用倒数建回边，让搜索也能从 b 推出 a 的比值。
            graph[a].emplace_back(b,values[i]);
            graph[b].emplace_back(a,1.0/values[i]);
        }
        vector<double> result;
        for (const auto& q : queries) {
            const auto& source = q[0];
            const auto& target = q[1];
            if (!graph.count(source) || !graph.count(target)) {
                result.push_back(-1.0);
                continue;
            }
            queue<pair<string,double>> pending;
            unordered_set<string> seen{source};
            pending.emplace(source,1.0);
            double value = -1.0;
            // 队列中保存 source/当前变量。走过当前/邻居这条边时，把两个比值相乘。
            while (!pending.empty()) {
                const auto [current,ratio] = pending.front();
                pending.pop();
                if (current == target) {
                    value = ratio;
                    break;
                }
                for (const auto& [next,edge] : graph.at(current))
                    if (seen.insert(next).second) pending.emplace(next,ratio*edge);
            }
            result.push_back(value);
        }
        return result;
    }
};
```

时间复杂度为 **O(E+Q(V+E))（平均）**，额外空间为 **O(V+E)**，返回结果的空间另计。 V 是变量数，E 是已知等式数，Q 是查询数。最坏情况下每次查询可能扫完整个连通分量。

## 用例走读

a/b=2、b/c=3 得出 a/c=6。未知变量 x 连自身比值也无法由题目推导。
