---
title: "763. 划分字母区间"
subtitle: "把字符串切成尽可能多段，使同一字母只出现在其中一段。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Partition Labels","划分字母区间","763","partition-labels","贪心算法","Greedy","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/partition-labels/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

把字符串切成尽可能多段，使同一字母只出现在其中一段。

[力扣原题与用例](https://leetcode.cn/problems/partition-labels/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

先记录字母最后出现的位置。当前段右界必须覆盖迄今见到的每个字母的最后位置，到达右界便可以切开。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> partitionLabels(string s) {
        array<int,26> last{};
        for (int i = 0; i < static_cast<int>(s.size()); ++i) last[s[i]-'a'] = i;
        vector<int> sizes;
        int start = 0, end = 0;
        for (int i = 0; i < static_cast<int>(s.size()); ++i) {
            // 当前分段要包含所见每个字母的最后位置，end 就是目前最早可切的边界。
            end = max(end,last[s[i]-'a']);
            if (end == i) {
                sizes.push_back(end-start+1);
                start = i+1;
            }
        }
        return sizes;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

abac 的前两个字符还不能切，因为 a 在下标 2 再出现一次，分段长度是 [3,1]。
