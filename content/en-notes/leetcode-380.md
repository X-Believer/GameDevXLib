---
title: "380. Insert Delete GetRandom O(1)"
subtitle: "Support average constant-time insertion, deletion, and uniform random sampling."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Insert Delete GetRandom O(1)","O(1) 时间插入、删除和获取随机元素","380","insert-delete-getrandom-o1","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/insert-delete-getrandom-o1/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Support average constant-time insertion, deletion, and uniform random sampling.

[LeetCode problem statement](https://leetcode.com/problems/insert-delete-getrandom-o1/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

An array supports sampling and a map locates values. Move the last element into the removed slot and update its index.

## C++ implementation

```cpp
class RandomizedSet {
    vector<int> items;
    unordered_map<int,size_t> index;
    mt19937 engine{random_device{}()};
public:
    bool insert(int value) {
        if (!index.try_emplace(value,items.size()).second) return false;
        items.push_back(value);
        return true;
    }

    bool remove(int value) {
        auto slot = index.find(value);
        if (slot == index.end()) return false;
        const size_t hole = slot->second;
        const int last = items.back();
        // Fill the gap with the last value and repair its index so active items stay densely packed.
        items[hole] = last;
        index.at(last) = hole;
        items.pop_back();
        index.erase(slot);
        return true;
    }

    int getRandom() {
        // Sample a uniform valid index. Each element occupies exactly one slot.
        return items[uniform_int_distribution<size_t>(0,items.size()-1)(engine)];
    }
};
```

Time **O(1) amortized**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

Insert 7 and 9, then remove 7. Every subsequent draw returns 9.
