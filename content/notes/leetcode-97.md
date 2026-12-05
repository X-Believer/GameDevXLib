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

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    bool isInterleave(string first, string second, string target) {
        if (first.size() + second.size() != target.size()) return false;
        vector<bool> match(second.size() + 1);
        match[0] = true;
        for (int j = 1; j <= second.size(); ++j)
            match[j] = match[j - 1] && second[j - 1] == target[j - 1];
        for (int i = 1; i <= first.size(); ++i) {
            match[0] = match[0] && first[i - 1] == target[i - 1];
            for (int j = 1; j <= second.size(); ++j) {
                char next = target[i + j - 1];
                match[j] = (match[j] && first[i - 1] == next) ||
                           (match[j - 1] && second[j - 1] == next);
            }
        }
        return match.back();
    }
};
```
