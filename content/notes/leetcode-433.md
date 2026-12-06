---
title: "433. 最小基因变化"
subtitle: "每步改动基因序列的一个字符，且新序列须在基因库中，求最少变换次数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Genetic Mutation","最小基因变化","433","minimum-genetic-mutation","图的广度优先搜索","Graph BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/minimum-genetic-mutation/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

每步改动基因序列的一个字符，且新序列须在基因库中，求最少变换次数。

[力扣原题与用例](https://leetcode.cn/problems/minimum-genetic-mutation/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把当前序列当图的顶点，枚举单字符邻居。按层 BFS，保证目标第一次出现所用步数最少。

## C++ 实现

```cpp
class Solution {
public:
    int minMutation(string start, string end, vector<string>& bank) {
        unordered_set<string> fresh(bank.begin(),bank.end());
        // 起始字符串允许在基因库外，先独立入队并从未发现集合中移除。
        fresh.erase(start);
        queue<pair<string,int>> work;
        work.emplace(start,0);
        while (!work.empty()) {
            auto [gene,steps] = work.front();
            work.pop();
            if (gene == end) return steps;
            // 一条边只改变一位。候选还在基因库时才入队，同时标记为已发现。
            for (char& base : gene) {
                const char previous = base;
                for (char ch : string_view("ACGT")) {
                    if (ch == previous) continue;
                    base = ch;
                    if (fresh.erase(gene)) work.emplace(gene,steps+1);
                }
                base = previous;
            }
        }
        return -1;
    }
};
```

时间复杂度为 **O(BL²)（平均）**，额外空间为 **O(BL)**，返回结果的空间另计。 B 为基因库容量，L 为序列长度。每个位置尝试固定数量的字符，哈希时仍要读取整条序列。

## 用例走读

AACCGGTT 经 AACCGGTA 到 AAACGGTA，两个中间步骤都要来自基因库。
