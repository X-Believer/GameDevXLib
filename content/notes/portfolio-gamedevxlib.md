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

查阅一篇 GAS 研读档案时，读者既可以从检索结果直接跳入目标段落，也可以在三维档案空间里挑选一盒磁带后再展开全文。GameDevXLib 承载了这条研读路径的网站工程：Unreal Engine 体现于具体的源码对读与实验记录之中，而站点底层则依托 Astro、Three.js 以及浏览器原生 API 构建。

<span id="让两个入口指向同一篇文章" aria-hidden="true"></span>

## 统一档案 ID 与持久化播放壳

在静态构建阶段，Astro 负责读取带有元数据的 Markdown 源文件，分别为中英文生成独立页面，并构建各自对应的 Pagefind 全文检索索引。为了打通不同入口，三维空间里的磁带模型、概览预览与正文页面共用同一套档案 ID，同时目录产物会保存可直接跳转的正文与段落定位地址。

交互路由与音频播放则采用分层隔离的架构：背景音乐驻留在外层持久化的播放会话中，阅读文档在可切换的界面容器内动态加载，浏览器的历史记录也会随导航同步更新。这种将播放会话生命周期与文章路由解耦的做法，使读者在连续翻阅多篇研读档案时依然能够保留当前的音乐播放进度。

<span id="简历表述" aria-hidden="true"></span>

## 工程实践与简历摘要

在总结这套双语技术资料馆的工程落地时，核心工作可以凝练为以下两条技术要点：

- 搭建 UE 与游戏设计的双语资料馆，使用 Astro 和 Pagefind 建立静态构建及全文检索流程，部署到 GitHub Pages。
- 将 Three.js 交互目录、静态阅读页与连续播放接入同一套档案 ID，处理浏览器前进后退和播放器生命周期。
