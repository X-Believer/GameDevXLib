---
title: "49. 字母异位词分组"
subtitle: "把由相同字母及相同次数构成的词分组。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Group Anagrams","字母异位词分组","49","group-anagrams","哈希","Hashing","哈希表","Hash maps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/group-anagrams/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把由相同字母及相同次数构成的词分组。

[力扣原题与用例](https://leetcode.cn/problems/group-anagrams/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

拷贝当前单词并按字符排序，把结果用作签名。字符种类和出现次数都一样的单词会落进同一组，即便原始次序不同。哈希表保存签名对应的组下标，真正写入结果的仍是原单词。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& words) {
        unordered_map<string, size_t> indices;
        vector<vector<string>> result;
        for (const auto& word : words) {
            string key = word;
            sort(key.begin(), key.end());
            // 排好序的字符完整保留次数，相同签名一定属于同组。
            auto [place, inserted] = indices.try_emplace(move(key), result.size());
            if (inserted) result.emplace_back();
            // 存原单词，不存签名，这样重复输入和原拼写都会保留。
            result[place->second].push_back(word);
        }
        return result;
    }
};
```

时间复杂度为 **O(Σ(w log(w+1)+1))（平均）**，额外空间为 **O(S)**，返回结果的空间另计。 w 表示单个词的长度，S 是所有字符的总数。

## 用例走读

eat、tea、eat 应形成含三项的一组，tan 自成一组。
