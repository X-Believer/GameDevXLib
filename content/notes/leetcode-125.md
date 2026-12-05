---
title: "125. 验证回文串"
subtitle: "忽略大小写和非字母数字后，检查字符串是否为回文。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Valid Palindrome","验证回文串","125","valid-palindrome","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/valid-palindrome/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/valid-palindrome.cpp"}]
---

## 题意

忽略大小写和非字母数字后，检查字符串是否为回文。

[力扣原题与用例](https://leetcode.cn/problems/valid-palindrome/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

双指针各自跳过不参与比较的字符，只比较规整后的有效字符。跳过后要重新检查指针是否交错，避免全是标点时越界。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/valid-palindrome.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    bool isPalindrome(string s) {
        int i = 0, j = s.length() - 1;
        while (i < j) {
            if (!isalnum(s[i])) {
                ++i;
            } else if (!isalnum(s[j])) {
                --j;
            } else if (tolower(s[i]) != tolower(s[j])) {
                return false;
            } else {
                ++i, --j;
            }
        }
        return true;
    }
};
```
