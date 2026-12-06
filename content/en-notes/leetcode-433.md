---
title: "433. Minimum Genetic Mutation"
subtitle: "Find the shortest legal mutation sequence with one character change per step."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Genetic Mutation","最小基因变化","433","minimum-genetic-mutation","图的广度优先搜索","Graph BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/minimum-genetic-mutation/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the shortest legal mutation sequence with one character change per step.

[LeetCode problem statement](https://leetcode.com/problems/minimum-genetic-mutation/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Enumerate one-character neighbors that belong to the bank. Breadth-first search visits the target at minimum depth.

## C++ implementation

```cpp
class Solution {
public:
    int minMutation(string start, string end, vector<string>& bank) {
        unordered_set<string> fresh(bank.begin(),bank.end());
        // The start may lie outside the bank. Make it the first queue entry and exclude it from undiscovered genes.
        fresh.erase(start);
        queue<pair<string,int>> work;
        work.emplace(start,0);
        while (!work.empty()) {
            auto [gene,steps] = work.front();
            work.pop();
            if (gene == end) return steps;
            // Each edge changes one position. Enqueue only legal undiscovered genes, removing them from the bank at discovery.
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

Time **O(BL²) expected**. Auxiliary space **O(BL)**, excluding the returned result. B is the bank size and L the gene length. Each position has a fixed number of replacement letters, and hashing reads the full gene.

## Walk through a test

AACCGGTT changes through AACCGGTA to AAACGGTA in two bank-validated steps.
