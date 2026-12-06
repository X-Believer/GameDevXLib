---
title: "146. LRU Cache"
subtitle: "Build an LRU cache with expected constant-time access and update."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["LRU Cache","LRU 缓存","146","lru-cache","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/lru-cache/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Build an LRU cache with expected constant-time access and update.

[LeetCode problem statement](https://leetcode.com/problems/lru-cache/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Use a hash table for lookup and a doubly linked list for recency. Move hits and updates to the recent end, and remove the oldest element from both structures when inserting at capacity.

## C++ implementation

```cpp
class LRUCache {
    using Iterator = list<pair<int,int>>::iterator;
    size_t capacity;
    list<pair<int,int>> recent;
    unordered_map<int,Iterator> where;

    void touch(Iterator at) {
        // Splice moves the existing node and preserves the iterator held by the map.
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
            // Remove the index entry before destroying the least recent node.
            where.erase(recent.back().first);
            recent.pop_back();
        }
        recent.emplace_front(key,value);
        where.emplace(key,recent.begin());
    }
};
```

Time **get/put O(1) expected**. Auxiliary space **O(c)**, excluding the returned result. c is the cache capacity. The map gives expected constant-time lookup, while splice and eviction operate on known nodes.

## Walk through a test

With capacity 2, insert 1 and 2, read 1, then insert 3. Entry 2 is evicted.
