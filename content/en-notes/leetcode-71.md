---
title: "71. Simplify Path"
subtitle: "Simplify an absolute Unix-style path."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Simplify Path","简化路径","71","simplify-path","栈","Stacks","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/simplify-path/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Simplify an absolute Unix-style path.

[LeetCode problem statement](https://leetcode.com/problems/simplify-path/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Split on slashes, ignore empty and single-dot components, and pop one directory for a double dot when possible. Names containing other dot sequences are ordinary directories.

## C++ implementation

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
            // Only a component equal to two dots goes up a level. Three dots is an ordinary name.
            if (name == "..") {
                if (!directories.empty()) directories.pop_back();
            } else if (!name.empty() && name != ".") directories.push_back(name);
            if (stop == input.size()) break;
            start = stop + 1;
        }
        // Rebuild slashes from the accepted components.
        string result;
        for (auto directory : directories) {
            result.push_back('/');
            result += directory;
        }
        return result.empty() ? "/" : result;
    }
};
```

Time **O(n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

/a//b/../.../. simplifies to /a/..., retaining the three-dot component.
