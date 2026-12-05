---
title: "380. Insert Delete GetRandom O(1)"
subtitle: "Support average constant-time insertion, deletion, and uniform random sampling."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Insert Delete GetRandom O(1)","O(1) 时间插入、删除和获取随机元素","380","insert-delete-getrandom-o1","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/insert-delete-getrandom-o1/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/insert-delete-getrandom-o1.cpp"}]
---

## Problem

Support average constant-time insertion, deletion, and uniform random sampling.

[LeetCode problem statement](https://leetcode.com/problems/insert-delete-getrandom-o1/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

An array supports sampling and a map locates values. Move the last element into the removed slot and update its index.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/insert-delete-getrandom-o1.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(1)
// Space: O(n)

class RandomizedSet {
public:
    /** Initialize your data structure here. */
    RandomizedSet() : gen_(random_device()()) {

    }

    /** Inserts a value to the set. Returns true if the set did not already contain the specified element. */
    bool insert(int val) {
        if (used_.count(val)) {
            return false;
        }

        set_.emplace_back(val);
        used_[val] = set_.size() - 1;

        return true;
    }

    /** Removes a value from the set. Returns true if the set contained the specified element. */
    bool remove(int val) {
        if (!used_.count(val)) {
            return false;
        }

        used_[set_.back()] = used_[val];
        swap(set_[used_[val]], set_.back());

        used_.erase(val);
        set_.pop_back();

        return true;
    }

    /** Get a random element from the set. */
    int getRandom() {
        uniform_int_distribution<int> dist(0, set_.size() - 1);
        return set_[dist(gen_)];
    }

private:
    vector<int> set_;
    unordered_map<int, int> used_;
    default_random_engine gen_;
};

/**
 * Your RandomizedSet object will be instantiated and called as such:
 * RandomizedSet obj = new RandomizedSet();
 * bool param_1 = obj.insert(val);
 * bool param_2 = obj.remove(val);
 * int param_3 = obj.getRandom();
 */
```
