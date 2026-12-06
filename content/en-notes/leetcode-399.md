---
title: "399. Evaluate Division"
subtitle: "Answer division queries from known variable ratios."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Evaluate Division","除法求值","399","evaluate-division","图","Graphs","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/evaluate-division/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Answer division queries from known variable ratios.

[LeetCode problem statement](https://leetcode.com/problems/evaluate-division/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Build a weighted graph with a/b on edge a→b and its reciprocal on b→a. A breadth-first traversal from the numerator carries the product along its path. Reaching the denominator gives the ratio. Unknown variables and disconnected components do not supply one.

## C++ implementation

```cpp
class Solution {
public:
    vector<double> calcEquation(vector<vector<string>>& equations, vector<double>& values,
                                vector<vector<string>>& queries) {
        unordered_map<string,vector<pair<string,double>>> graph;
        for (size_t i = 0; i < equations.size(); ++i) {
            const auto& a = equations[i][0];
            const auto& b = equations[i][1];
            // Add a reciprocal edge so a query can also traverse from b to a.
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
            // Queue source/current ratios. Multiplying by current/neighbor yields source/neighbor.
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

Time **O(E+Q(V+E)) expected**. Auxiliary space **O(V+E)**, excluding the returned result. V is the variable count, E the equation count, and Q the query count. One query can traverse a full component.

## Walk through a test

a/b=2 and b/c=3 imply a/c=6. An unknown x has no derivable ratio even with itself.
