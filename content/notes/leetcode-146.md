---
title: "146. LRU 缓存"
subtitle: "实现支持常量平均时间读写的 LRU 缓存。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["LRU Cache","LRU 缓存","146","lru-cache","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/lru-cache/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/lru-cache.cpp"}]
---

## 题意

实现支持常量平均时间读写的 LRU 缓存。

[力扣原题与用例](https://leetcode.cn/problems/lru-cache/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

哈希表定位条目，双向链表维护使用顺序。读命中或更新后把节点移到最近端；满容量插入时，从最旧端淘汰并同步移出哈希表。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/lru-cache.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(1), per operation.
// Space: O(k), k is the capacity of cache.

#include <list>

class LRUCache {
public:
    LRUCache(int capacity) : capa_(capacity) {
    }

    int get(int key) {
        if (!map_.count(key)) {
            return -1;
        }
        // It key exists, update it.
        const auto value = map_[key]->second;
        update(key, value);
        return value;
    }

    void put(int key, int value) {
        if (capa_ <= 0) {
            return;
        }

        // If cache is full while inserting, remove the last one.
        if (!map_.count(key) && list_.size() == capa_) {
            auto del = list_.front(); list_.pop_front();
            map_.erase(del.first);
        }
        update(key, value);
    }

private:
    list<pair<int, int>> list_; // key, value
    unordered_map<int, list<pair<int, int>>::iterator> map_; // key, list iterator
    int capa_;

    // Update (key, iterator of (key, value)) pair
    void update(int key, int value) {
        auto it = map_.find(key);
        if (it != map_.end()) {
            list_.erase(it->second);
        }
        list_.emplace_back(key, value);
        map_[key] = prev(end(list_));
    }
};
```
