---
title: "97. 交错字符串"
subtitle: "判断第三个字符串是否由前两个字符串各自保持顺序地交错拼成。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Interleaving String","交错字符串","97","interleaving-string","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/interleaving-string/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断第三个字符串是否由前两个字符串各自保持顺序地交错拼成。

[力扣原题与用例](https://leetcode.cn/problems/interleaving-string/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用前缀长度 (i,j) 表示已经消耗的两个位置，检查哪一个前一个状态可达且末字符匹配。长度不相等时立即失败，一维压缩时要分清旧行与当前行。

## C++ 实现

```cpp
class Solution {
public:
    bool isInterleave(string first, string second, string target) {
        if (first.size() + second.size() != target.size()) return false;
        vector<bool> reachable(second.size() + 1);
        reachable[0] = true;
        for (size_t j = 1; j <= second.size(); ++j)
            reachable[j] = reachable[j - 1] && second[j - 1] == target[j - 1];
        for (size_t i = 1; i <= first.size(); ++i) {
            reachable[0] = reachable[0] && first[i - 1] == target[i - 1];
            for (size_t j = 1; j <= second.size(); ++j) {
                const char last = target[i + j - 1];
                // 当前槽尚存上一行，左侧槽已属于这一行，分别代表从 first 或 second 取末字符。
                reachable[j] = (reachable[j] && first[i - 1] == last) ||
                               (reachable[j - 1] && second[j - 1] == last);
            }
        }
        return reachable.back();
    }
};
```

时间复杂度为 **O(mn+m+n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

ab 和 cd 可交错成 acbd。adbc 会打破 cd 的字符顺序。
