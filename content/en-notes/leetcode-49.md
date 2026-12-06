---
title: "49. Group Anagrams"
subtitle: "Group words with identical letter multiplicities."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Group Anagrams","字母异位词分组","49","group-anagrams","哈希","Hashing","哈希表","Hash maps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/group-anagrams/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Group words with identical letter multiplicities.

[LeetCode problem statement](https://leetcode.com/problems/group-anagrams/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Sort a copy of each word to produce a signature. Words with the same character multiset share that signature even when their original order differs. The map locates the group, whose entries keep the original words.

## C++ implementation

```cpp
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& words) {
        unordered_map<string, size_t> indices;
        vector<vector<string>> result;
        for (const auto& word : words) {
            string key = word;
            sort(key.begin(), key.end());
            // A sorted string retains multiplicity and uniquely identifies the whole group.
            auto [place, inserted] = indices.try_emplace(move(key), result.size());
            if (inserted) result.emplace_back();
            // Store the original word, preserving spelling and duplicate inputs.
            result[place->second].push_back(word);
        }
        return result;
    }
};
```

Time **O(Σ(w log(w+1)+1)) expected**. Auxiliary space **O(S)**, excluding the returned result. w is an individual word length and S is the total number of characters.

## Walk through a test

eat, tea, and eat make one three-item group, with tan in its own group.
