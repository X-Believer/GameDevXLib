---
title: "GameDevXLib｜UE 研读资料馆"
subtitle: "把 UE 源码与游戏设计笔记连到双语静态页面、全文搜索和可交互的三维档案。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","source"]
sourceAuthors: ["Shuyang Xing"]
keywords: ["GameDevXLib","Astro","Three.js","Pagefind","GitHub Pages","静态构建","内容索引","浏览器存储","History API"]
sources: [{"label":"GameDevXLib","url":"https://github.com/X-Believer/GameDevXLib"},{"label":"双语静态构建与搜索","url":"https://github.com/X-Believer/GameDevXLib/blob/01b64f0eac0348516fe3aadea992b9d25dcc9bda/scripts/build-bilingual.mjs#L14-L22"},{"label":"从档案正文生成三维目录","url":"https://github.com/X-Believer/GameDevXLib/blob/01b64f0eac0348516fe3aadea992b9d25dcc9bda/src/lib/rhine-catalog.js#L48-L74"},{"label":"阅读与播放会话的路由边界","url":"https://github.com/X-Believer/GameDevXLib/blob/01b64f0eac0348516fe3aadea992b9d25dcc9bda/src/lib/music-shell.js#L191-L228"}]
related: ["shuyang-projects","portfolio-throne","portfolio-aura","gdc-2015-foddy-physics"]
---

找一篇 GAS 档案时，读者可以从搜索结果进入指定段落，也可以在三维档案里选一盒磁带再打开全文。GameDevXLib 是这条研读流程的网站工程，UE 部分体现在源码对读和实验内容，站点本身使用 Astro、Three.js 和浏览器 API。

## 让两个入口指向同一篇文章

Astro 读取带元数据的 Markdown，为中英文各构建页面，并生成相应的 Pagefind 索引。三维磁带、概览和正文同用档案 ID，目录产物保存可跳转的正文和段落地址。音乐留在外层播放会话，阅读文档在可切换的界面内加载，浏览器历史记录同步更新。这项设计把会话生命周期和文章路由拆开，读者连续看几篇档案时便可以保留音乐进度。

## 简历表述

- 搭建 UE 与游戏设计的双语资料馆，使用 Astro 和 Pagefind 建立静态构建及全文检索流程，部署到 GitHub Pages。
- 将 Three.js 交互目录、静态阅读页与连续播放接入同一套档案 ID，处理浏览器前进后退和播放器生命周期。
