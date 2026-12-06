---
title: "30. 串联所有单词的子串"
subtitle: "找出所有等长词各出现指定次数、紧挨排列的子串起点。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Substring with Concatenation of All Words","串联所有单词的子串","30","substring-with-concatenation-of-all-words","滑动窗口","Sliding window","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/substring-with-concatenation-of-all-words/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

找出所有等长词各出现指定次数、紧挨排列的子串起点。

[力扣原题与用例](https://leetcode.cn/problems/substring-with-concatenation-of-all-words/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把起点按词长的余数分组，在每组里按整词滑窗。碰到不认识的词就清空，某词超过上限时从窗口左边释放，窗口达到所需词数时记录。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> findSubstring(string s, vector<string>& words) {
        const int width = words.front().size(), count = words.size(), n = s.size();
        const string_view text(s);
        unordered_map<string_view, int> required;
        for (const auto& word : words) ++required[word];

        vector<int> starts;
        // 合法窗口由整词组成。按起点模词长分组后，每次可以跨一个词。
        for (int offset = 0; offset < width && offset + width * count <= n; ++offset) {
            unordered_map<string_view, int> used;
            int left = offset, size = 0;
            for (int right = offset; right + width <= n; right += width) {
                const auto word = text.substr(right, width);
                const auto need = required.find(word);
                if (need == required.end()) {
                    used.clear();
                    left = right + width;
                    size = 0;
                    continue;
                }
                ++used[word];
                ++size;
                // 仅新加入的词可能超量。收缩到它恢复配额，其他词也不会超量。
                while (used[word] > need->second) {
                    --used[text.substr(left, width)];
                    left += width;
                    --size;
                }
                if (size == count) starts.push_back(left);
            }
        }
        return starts;
    }
};
```

时间复杂度为 **O((n+k)w)（平均）**，额外空间为 **O(k)**，返回结果的空间另计。 n 是文本长度，k 是词数，w 是统一的词长。字符串视图避免复制，计算哈希仍需读 w 个字符。

## 用例走读

在 foofoofoobar 中找 foo 与 bar，前面连续的 foo 会迫使窗口左移，唯一答案是下标 6。
