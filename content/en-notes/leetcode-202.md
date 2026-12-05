---
title: "202. Happy Number"
subtitle: "Repeatedly sum squared digits and decide whether the sequence reaches one."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Happy Number","快乐数","202","happy-number","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/happy-number/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/happy-number.cpp"}]
---

## Problem

Repeatedly sum squared digits and decide whether the sequence reaches one.

[LeetCode problem statement](https://leetcode.com/problems/happy-number/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Each value has one deterministic successor. A repeat before reaching one produces a cycle. Detect it with a visited set or two speeds of traversal.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/happy-number.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(k), where k is the steps to be happy number
// Space: O(k)

class Solution {
public:
    bool isHappy(int n) {
        unordered_set<int> visited;
        while (n != 1 && !visited.count(n)) {
            visited.emplace(n);
            n = nextNumber(n);
        }
        return n == 1;
    }

    int nextNumber(int n) {
        int sum = 0;
        while (n) {
            sum += pow(n % 10, 2);
            n /= 10;
        }
        return sum;
    }
};
```
