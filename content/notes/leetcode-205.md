---
title: "205. 同构字符串"
subtitle: "判断两字符串能否通过一一对应的字符替换变成彼此。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Isomorphic Strings","同构字符串","205","isomorphic-strings","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/isomorphic-strings/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/isomorphic-strings.cpp"}]
---

## 题意

判断两字符串能否通过一一对应的字符替换变成彼此。

[力扣原题与用例](https://leetcode.cn/problems/isomorphic-strings/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

一个方向的映射只能保证同一源字符对应同一目标。还须约束逆向唯一性，可以同时记录两侧上次出现的位置并逐位比较。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/isomorphic-strings.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    bool isIsomorphic(string s, string t) {
        if (s.length() != t.length()) {
            return false;
        }
        vector<int> s2t(256, 0), t2s(256, 0);
        for (int i = 0; i < s.length(); ++i) {
            if (s2t[s[i]] == 0 && t2s[t[i]] == 0) {
                s2t[s[i]] = t[i];
                t2s[t[i]] = s[i];
            } else if (s2t[s[i]] != t[i]) {
                // Contradict mapping.
                return false;
            }
        }
        return true;
    }
};
```
