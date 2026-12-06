---
title: "394. Decode String"
subtitle: "Expand nested repetition expressions such as a number followed by a bracketed substring."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Decode String","字符串解码","394","decode-string","栈","Stacks","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/decode-string/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Expand nested repetition expressions such as a number followed by a bracketed substring.

[LeetCode problem statement](https://leetcode.com/problems/decode-string/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Save the outer prefix and count when opening a bracket. Restore and concatenate when closing it. Account for expanded output in the cost.

## C++ implementation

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
                // Save the outer prefix and multiplier, then start a fresh nested fragment.
                active.emplace_back(move(current),count);
                current.clear();
                count = 0;
            } else if (ch == ']') {
                auto [prefix,repeat] = move(active.back());
                active.pop_back();
                // The inner fragment is already decoded. Append its requested copies to the saved prefix.
                prefix.reserve(prefix.size()+current.size()*repeat);
                for (int i = 0; i < repeat; ++i) prefix += current;
                current = move(prefix);
            } else current.push_back(ch);
        }
        return current;
    }
};
```

Time **O(n+C)**. Auxiliary space **O(d+M)**, excluding the returned result. n is the encoded length and C counts characters appended over all closures, including repeated copies at different nesting levels. d is nesting depth and M the decoded length.

## Walk through a test

2[a3[b]] decodes the inner bbb first, then repeats abbb to get abbbabbb.
