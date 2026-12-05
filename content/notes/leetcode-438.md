---
title: "438. 找到字符串中所有字母异位词"
subtitle: "找出长串中每个能重排成模式串的窗口起点。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find All Anagrams in a String","找到字符串中所有字母异位词","438","find-all-anagrams-in-a-string","滑动窗口","Sliding window","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-all-anagrams-in-a-string/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/find-all-anagrams-in-a-string.cpp"}]
---

## 题意

找出长串中每个能重排成模式串的窗口起点。

[力扣原题与用例](https://leetcode.cn/problems/find-all-anagrams-in-a-string/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

窗口长度固定。每步移入一个字符并移出一个字符，利用计数差判定字符多重集合是否一致。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/find-all-anagrams-in-a-string.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    vector<int> findAnagrams(string s, string p) {
        vector<int> result;
        if (p.empty() || s.empty()) {
            return result;
        }

        vector<int> cnts(26);
        for (const auto& c : p) {
            ++cnts[c - 'a'];
        }

        for (int left = 0, right = 0; right < s.length(); ++right) {
            --cnts[s[right] - 'a'];
            while (left <= right && cnts[s[right] - 'a'] < 0) {
                ++cnts[s[left++] - 'a'];
            }
            if (right - left + 1 == p.length()) {
                result.emplace_back(left);
            }
        }
        return result;
    }
};
```
