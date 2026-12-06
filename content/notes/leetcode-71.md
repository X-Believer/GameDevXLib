---
title: "71. 简化路径"
subtitle: "将 Unix 绝对路径化为标准简化路径。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Simplify Path","简化路径","71","simplify-path","栈","Stacks","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/simplify-path/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

将 Unix 绝对路径化为标准简化路径。

[力扣原题与用例](https://leetcode.cn/problems/simplify-path/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按斜杠分段，忽略空段和单点，双点则在栈非空时移出一段。多个点但不完全等于双点的名字仍是普通目录。

## C++ 实现

```cpp
class Solution {
public:
    string simplifyPath(string path) {
        vector<string_view> directories;
        const string_view input(path);
        size_t start = 0;
        while (start < input.size()) {
            size_t stop = input.find('/', start);
            if (stop == string_view::npos) stop = input.size();
            const auto name = input.substr(start, stop - start);
            // 只认整个目录名为两个点的上一级指令，三个点是普通名字。
            if (name == "..") {
                if (!directories.empty()) directories.pop_back();
            } else if (!name.empty() && name != ".") directories.push_back(name);
            if (stop == input.size()) break;
            start = stop + 1;
        }
        // 栈内只放有效的目录名，拼接时就能统一重建斜杠。
        string result;
        for (auto directory : directories) {
            result.push_back('/');
            result += directory;
        }
        return result.empty() ? "/" : result;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

/a//b/../.../. 应归约为 /a/...，三个点的目录仍要保留。
