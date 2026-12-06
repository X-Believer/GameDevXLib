---
title: "24. Swap Nodes in Pairs"
subtitle: "Swap adjacent nodes in pairs, leaving a final unpaired node in place."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Swap Nodes in Pairs","两两交换链表中的节点","24","swap-nodes-in-pairs","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/swap-nodes-in-pairs/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Swap adjacent nodes in pairs, leaving a final unpaired node in place.

[LeetCode problem statement](https://leetcode.com/problems/swap-nodes-in-pairs/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Keep the previous pair's tail with a dummy head and save the suffix. Rewire the predecessor, second node, and first node, then continue from the pair's new tail.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* swapPairs(ListNode* head) {
        ListNode dummy(0, head);
        ListNode* previous = &dummy;
        while (previous->next && previous->next->next) {
            ListNode* first = previous->next;
            ListNode* second = first->next;
            // Attach the first node to the suffix before inserting the second ahead of it.
            first->next = second->next;
            second->next = first;
            previous->next = second;
            previous = first;
        }
        // A final single node keeps its existing link.
        return dummy.next;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

In [1,2,3], only the first pair changes and the tail remains 3.
