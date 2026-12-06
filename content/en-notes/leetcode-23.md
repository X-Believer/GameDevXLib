---
title: "23. Merge k Sorted Lists"
subtitle: "Merge k sorted linked lists."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Merge k Sorted Lists","合并 K 个升序链表","23","merge-k-sorted-lists","链表","Linked lists","分治","Divide and conquer","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/merge-k-sorted-lists/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Merge k sorted linked lists.

[LeetCode problem statement](https://leetcode.com/problems/merge-k-sorted-lists/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Merge pairs of lists in rounds. Every node is visited at most once per round and the number of rounds is logarithmic in the number of lists. Empty lists can take part in a pair.

## C++ implementation

```cpp
class Solution {
    static ListNode* merge(ListNode* a, ListNode* b) {
        ListNode dummy;
        ListNode* tail = &dummy;
        while (a && b) {
            ListNode** source = a->val <= b->val ? &a : &b;
            tail->next = *source;
            tail = tail->next;
            *source = (*source)->next;
        }
        tail->next = a ? a : b;
        return dummy.next;
    }
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        // Each pass merges neighboring groups into their left slot. Null lists merge normally.
        for (size_t width = 1; width < lists.size(); width *= 2) {
            for (size_t i = 0; i + width < lists.size(); i += 2 * width) {
                lists[i] = merge(lists[i], lists[i + width]);
            }
        }
        return lists.empty() ? nullptr : lists.front();
    }
};
```

Time **O(k+N log(k+1))**. Auxiliary space **O(1)**, excluding the returned result. k is the number of lists and N their total node count. The algorithm reuses input nodes and head slots.

## Walk through a test

Merge [1,4], an empty list, and [2,3]. The unpaired group carries forward and the final list is [1,2,3,4].
