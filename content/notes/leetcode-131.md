---
title: "131. 分割回文串"
subtitle: "把字符串切成若干连续回文，列出所有切法。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Palindrome Partitioning","分割回文串","131","palindrome-partitioning","回溯","Backtracking","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/palindrome-partitioning/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

把字符串切成若干连续回文，列出所有切法。

[力扣原题与用例](https://leetcode.cn/problems/palindrome-partitioning/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

从当前下标尝试各段结尾，只有该片段是回文才推进递归。一张区间回文表可复用子区间判断，剩余为空时提交当前切分。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<string>> partition(string s) {
        const int n = s.size();
        vector<vector<bool>> palindrome(n, vector<bool>(n));
        for (int left = n-1; left >= 0; --left) {
            // 去掉两端后的区间位于更靠下一行，倒序准备 left 可让它先算好。
            for (int right = left; right < n; ++right)
                palindrome[left][right] = s[left] == s[right] &&
                                         (right-left < 2 || palindrome[left+1][right-1]);
        }
        vector<vector<string>> result;
        vector<string> parts;
        auto split = [&](auto&& self,int left) -> void {
            if (left == n) {
                result.push_back(parts);
                return;
            }
            for (int end = left; end < n; ++end) {
                if (!palindrome[left][end]) continue;
                // 递归返回后移除这段，才能从同一个起点尝试其它长度。
                parts.push_back(s.substr(left,end-left+1));
                self(self,end+1);
                parts.pop_back();
            }
        };
        split(split,0);
        return result;
    }
};
```

时间复杂度为 **O(n²+n·2ⁿ)**，额外空间为 **O(n²)**，返回结果的空间另计。

## 用例走读

aab 的合法切分为 [a,a,b] 和 [aa,b]，ab 当作一段时会在表中被排除。
