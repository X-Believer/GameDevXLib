---
title: "23. 合并 K 个升序链表"
subtitle: "将 k 条排序链表合并。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Merge k Sorted Lists","合并 K 个升序链表","23","merge-k-sorted-lists","链表","Linked lists","分治","Divide and conquer","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/merge-k-sorted-lists/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

将 k 条排序链表合并。

[力扣原题与用例](https://leetcode.cn/problems/merge-k-sorted-lists/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用分治把有序链两两合并，每一层至多访问所有节点一次，层数随链条数对数增长。空链要允许参与配对，不能假设每条都有首节点。

## C++ 实现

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
        // 每一轮把相邻的两组合成一组，在左槽保存结果。空链也可以参与合并。
        for (size_t width = 1; width < lists.size(); width *= 2) {
            for (size_t i = 0; i + width < lists.size(); i += 2 * width) {
                lists[i] = merge(lists[i], lists[i + width]);
            }
        }
        return lists.empty() ? nullptr : lists.front();
    }
};
```

时间复杂度为 **O(k+N log(k+1))**，额外空间为 **O(1)**，返回结果的空间另计。 k 是链表数，N 是节点总数。复用节点和输入数组里的头指针槽位。

## 用例走读

合并 [1,4]、空链和 [2,3]，末尾那组在第一轮无需配对，最终返回 [1,2,3,4]。
