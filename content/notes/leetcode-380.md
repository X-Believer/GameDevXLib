---
title: "380. O(1) 时间插入、删除和获取随机元素"
subtitle: "实现均摊常数时间的插入、删除和等概率随机取值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Insert Delete GetRandom O(1)","O(1) 时间插入、删除和获取随机元素","380","insert-delete-getrandom-o1","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/insert-delete-getrandom-o1/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

实现均摊常数时间的插入、删除和等概率随机取值。

[力扣原题与用例](https://leetcode.cn/problems/insert-delete-getrandom-o1/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

连续数组负责均匀采样，映射负责定位。删除时以尾元素补洞，再更新被挪动元素的下标。

## C++ 实现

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
        // 用尾项填补空槽，让活跃元素始终紧密排列，已有键的下标同步更新。
        items[hole] = last;
        index.at(last) = hole;
        items.pop_back();
        index.erase(slot);
        return true;
    }

    int getRandom() {
        // 等概率抽取合法下标，每个元素在数组中恰好占一个位置。
        return items[uniform_int_distribution<size_t>(0,items.size()-1)(engine)];
    }
};
```

时间复杂度为 **O(1)（摊还）**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

添加 7、9，再移除 7，此时多次随机抽取都只能返回 9。
