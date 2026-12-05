---
title: "399. 除法求值"
subtitle: "根据已知变量比值回答若干除法查询。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Evaluate Division","除法求值","399","evaluate-division","图","Graphs","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/evaluate-division/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/evaluate-division.cpp"}]
---

## 题意

根据已知变量比值回答若干除法查询。

[力扣原题与用例](https://leetcode.cn/problems/evaluate-division/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

带权并查集将节点权重表示为对父节点的比值。路径压缩时累乘，两点同根时相除即可；未知变量无从推导。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/evaluate-division.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O((e + q) * α(n)) ~= O(e + q), using either one of "path compression" and "union by rank" results in amortized O(logn)
//                                     , using  both results in α(n) ~= O(1)
// Space: O(n)

class Solution {
public:
    vector<double> calcEquation(vector<vector<string>>& equations, vector<double>& values, vector<vector<string>>& queries) {
        UnionFind union_find;
        for (int i = 0; i < equations.size(); ++i) {
            union_find.union_set(equations[i][0], equations[i][1], values[i]);
        }

        vector<double> result;
        for (const auto& q : queries) {
            result.emplace_back(union_find.query_set(q[0], q[1]));
        }
        return result;
    }

private:
    class UnionFind {
    public:
        UnionFind() {
        }

        pair<string, double> find_set(const string& x) {
            if (!set_.count(x)) {
                set_[x] = pair(x, 1.0);
            }
            const auto& [xp, xr] = set_[x];
            if (x != xp) {
                const auto& [pp, pr] = find_set(xp);  // Path compression.
                set_[x] = pair(pp, xr * pr);
            }
            return set_[x];
        }

        bool union_set(const string& x, const string& y, double r) {
            const auto& [xp, xr] = find_set(x);
            const auto& [yp, yr] = find_set(y);
            if (xp == yp) {
                return false;
            }
            if (rank_[xp] < rank_[yp]) {  // Union by rank.
                set_[xp] = pair(yp, r * yr / xr);
            } else if (rank_[xp] > rank_[yp]) {
                set_[yp] = pair(xp, 1.0 / r * xr / yr);
            } else {
                set_[yp] = pair(xp, 1.0 / r * xr / yr);
                ++rank_[xp];
            }
            return true;
        }

        double query_set(const string& x, const string& y) {
            if (!set_.count(x) || !set_.count(y)) {
                return -1.0;
            }
            const auto& [xp, xr] = find_set(x);
            const auto& [yp, yr] = find_set(y);
            return (xp == yp) ? xr / yr : -1.0;
        }

    private:
        unordered_map<string, pair<string, double>> set_;
        unordered_map<string, int> rank_;
    };

    class UnionFindPathCompressionOnly {
    public:
        UnionFindPathCompressionOnly() {
        }

        pair<string, double> find_set(const string& x) {
            if (!set_.count(x)) {
                set_[x] = pair(x, 1.0);
            }
            const auto& [xp, xr] = set_[x];
            if (x != xp) {
                const auto& [pp, pr] = find_set(xp);  // Path compression.
                set_[x] = pair(pp, xr * pr);
            }
            return set_[x];
        }

        bool union_set(const string& x, const string& y, double r) {
            const auto& [xp, xr] = find_set(x);
            const auto& [yp, yr] = find_set(y);
            if (xp == yp) {
                return false;
            }
            set_[xp] = pair(yp, r * yr / xr);
            return true;
        }

        double query_set(const string& x, const string& y) {
            if (!set_.count(x) || !set_.count(y)) {
                return -1.0;
            }
            const auto& [xp, xr] = find_set(x);
            const auto& [yp, yr] = find_set(y);
            return (xp == yp) ? xr / yr : -1.0;
        }

    private:
        unordered_map<string, pair<string, double>> set_;
    };
};
```
