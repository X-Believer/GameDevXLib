---
title: "14. 最长公共前缀"
subtitle: "求一组字符串从开头算起的共同前缀。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Common Prefix","最长公共前缀","14","longest-common-prefix","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/longest-common-prefix/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求一组字符串从开头算起的共同前缀。

[力扣原题与用例](https://leetcode.cn/problems/longest-common-prefix/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按字符列比较，一列中有人已经到末尾，或出现不同字符时，上一列就是共同前缀的结尾。测试空字符串和一个字符串完全是另一个的前缀。

## C++ 实现

```cpp
class Solution {
public:
    string longestCommonPrefix(vector<string>& strings) {
        if (strings.empty()) return {};
        const auto& first = strings.front();
        for (size_t column = 0; column < first.size(); ++column) {
            for (size_t row = 1; row < strings.size(); ++row) {
                // 只有整列都一致才能扩展前缀。较短字符串也会使扫描停止。
                if (column >= strings[row].size() || strings[row][column] != first[column]) {
                    return first.substr(0, column);
                }
            }
        }
        return first;
    }
};
```

时间复杂度为 **O(kp)**，额外空间为 **O(1)**，返回结果的空间另计。 k 是字符串数，p 是第一个字符串的长度，最多比较 p 列。

## 用例走读

flow、flower 和 fl 在第三列停止，公共前缀为 fl。
