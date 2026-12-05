---
title: "14. 最长公共前缀"
subtitle: "求一组字符串从开头算起的共同前缀。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Common Prefix","最长公共前缀","14","longest-common-prefix","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/longest-common-prefix/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/longest-common-prefix.cpp"}]
---

## 题意

求一组字符串从开头算起的共同前缀。

[力扣原题与用例](https://leetcode.cn/problems/longest-common-prefix/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按字符列比较，一列中有人已经到末尾，或出现不同字符时，上一列就是共同前缀的结尾。测试空字符串和一个字符串完全是另一个的前缀。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/longest-common-prefix.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n * k), k is the length of the common prefix
// Space: O(1)

class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        if (strs.empty()) {
            return "";
        }

        for (int i = 0; i < strs[0].length(); ++i) {
            for (const auto& str : strs) {
                if (i >= str.length() || str[i] != strs[0][i]) {
                    return strs[0].substr(0, i);
                }
            }
        }
        return strs[0];
    }
};
```
