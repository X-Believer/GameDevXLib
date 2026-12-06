---
title: "146. LRU 缓存"
subtitle: "实现支持常量平均时间读写的 LRU 缓存。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["LRU Cache","LRU 缓存","146","lru-cache","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/lru-cache/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

实现支持常量平均时间读写的 LRU 缓存。

[力扣原题与用例](https://leetcode.cn/problems/lru-cache/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

哈希表定位条目，双向链表维护使用顺序。读命中或更新后把节点移到最近端；满容量插入时，从最旧端淘汰并同步移出哈希表。

## C++ 实现

```cpp
class LRUCache {
    using Iterator = list<pair<int,int>>::iterator;
    size_t capacity;
    list<pair<int,int>> recent;
    unordered_map<int,Iterator> where;

    void touch(Iterator at) {
        // splice 移动原节点，哈希表里的迭代器依然有效。
        recent.splice(recent.begin(),recent,at);
    }
public:
    explicit LRUCache(int capacity) : capacity(capacity) {}

    int get(int key) {
        auto hit = where.find(key);
        if (hit == where.end()) return -1;
        touch(hit->second);
        return hit->second->second;
    }

    void put(int key, int value) {
        if (auto hit = where.find(key); hit != where.end()) {
            hit->second->second = value;
            touch(hit->second);
            return;
        }
        if (!capacity) return;
        if (recent.size() == capacity) {
            // 释放最旧节点前先删掉索引，避免留下悬挂迭代器。
            where.erase(recent.back().first);
            recent.pop_back();
        }
        recent.emplace_front(key,value);
        where.emplace(key,recent.begin());
    }
};
```

时间复杂度为 **get/put O(1) 平均**，额外空间为 **O(c)**，返回结果的空间另计。 c 为缓存容量。哈希表期望常数时间定位，链表移动和淘汰均只调整端点或已有节点。

## 用例走读

容量为 2 时写入 1 和 2，读取 1 后再写入 3，应淘汰 2。
