---
title: "17. Letter Combinations of a Phone Number"
subtitle: "Enumerate the letter strings represented by a sequence of telephone keys."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Letter Combinations of a Phone Number","电话号码的字母组合","17","letter-combinations-of-a-phone-number","回溯","Backtracking","回溯","Backtracking","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/letter-combinations-of-a-phone-number/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Enumerate the letter strings represented by a sequence of telephone keys.

[LeetCode problem statement](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

The search state is the slot being filled. Each branch picks one letter from that key and leaves future slots for deeper calls to overwrite. Allocate the buffer once and copy it when it is complete.

## C++ implementation

```cpp
class Solution {
public:
    vector<string> letterCombinations(string digits) {
        if (digits.empty()) return {};
        const array<string_view, 8> keys{"abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};
        vector<string> result;
        string current(digits.size(), ' ');
        auto fill = [&](auto&& self, size_t index) -> void {
            if (index == digits.size()) {
                result.push_back(current);
                return;
            }
            // Each depth owns one slot. Deeper calls overwrite their own slots.
            for (char ch : keys[digits[index] - '2']) {
                current[index] = ch;
                self(self, index + 1);
            }
        };
        fill(fill, 0);
        return result;
    }
};
```

Time **O(nd)**. Auxiliary space **O(n)**, excluding the returned result. n is the digit count and d is the number of combinations, each copied at length n.

## Walk through a test

Both digits in 79 have four choices, yielding 16 combinations starting with pw.
