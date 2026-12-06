---
title: "394. 字符串解码"
subtitle: "展开带嵌套的重复编码，数字决定紧接括号内的串重复几次。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Decode String","字符串解码","394","decode-string","栈","Stacks","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/decode-string/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

展开带嵌套的重复编码，数字决定紧接括号内的串重复几次。

[力扣原题与用例](https://leetcode.cn/problems/decode-string/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

进入一层时保存外层前缀和重复次数。闭括号时把已经展开的内层拼回外层，实际成本需计入展开输出。

## C++ 实现

```cpp
class Solution {
public:
    string decodeString(string s) {
        vector<pair<string,int>> active;
        string current;
        int count = 0;
        for (char ch : s) {
            if (ch >= '0' && ch <= '9') count = count*10 + ch-'0';
            else if (ch == '[') {
                // 进入内层前保存外层前缀和次数，新的一层从空串开始。
                active.emplace_back(move(current),count);
                current.clear();
                count = 0;
            } else if (ch == ']') {
                auto [prefix,repeat] = move(active.back());
                active.pop_back();
                // 内层已经递归式展开，闭括号时把重复后的内容拼回前缀。
                prefix.reserve(prefix.size()+current.size()*repeat);
                for (int i = 0; i < repeat; ++i) prefix += current;
                current = move(prefix);
            } else current.push_back(ch);
        }
        return current;
    }
};
```

时间复杂度为 **O(n+C)**，额外空间为 **O(d+M)**，返回结果的空间另计。 n 是编码长度，C 是所有闭括号处理时追加文字的总字符数，嵌套可能多次复制同一段。d 为嵌套深度，M 为展开结果长度。

## 用例走读

2[a3[b]] 先得到内部 bbb，再把 abbb 拼两次，输出 abbbabbb。
