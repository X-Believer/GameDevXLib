---
title: "GameDevXLib | Unreal Engine study archive"
subtitle: "Connect Unreal Engine source studies and game-design notes to a bilingual static site, full-text search, and an interactive 3D archive."
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","source"]
sourceAuthors: ["Shuyang Xing"]
keywords: ["GameDevXLib","Astro","Three.js","Pagefind","GitHub Pages","static generation","content indexing","browser storage","History API"]
sources: [{"label":"GameDevXLib","url":"https://github.com/X-Believer/GameDevXLib"},{"label":"Bilingual build and search indexes","url":"https://github.com/X-Believer/GameDevXLib/blob/01b64f0eac0348516fe3aadea992b9d25dcc9bda/scripts/build-bilingual.mjs#L14-L22"},{"label":"Generating the 3D catalog from article content","url":"https://github.com/X-Believer/GameDevXLib/blob/01b64f0eac0348516fe3aadea992b9d25dcc9bda/src/lib/rhine-catalog.js#L48-L74"},{"label":"Routing between the reader and playback shell","url":"https://github.com/X-Believer/GameDevXLib/blob/01b64f0eac0348516fe3aadea992b9d25dcc9bda/src/lib/music-shell.js#L191-L228"}]
related: ["shuyang-projects","portfolio-throne","portfolio-aura","gdc-2015-foddy-physics"]
---

A reader can reach a GAS article from a search result or open it by choosing a tape in the 3D archive. GameDevXLib connects those paths. Unreal Engine is the subject of its source studies and experiments, and the site runs on Astro, Three.js, and browser APIs.

## One article, several paths in

Astro reads Markdown and its metadata, then builds Chinese and English pages with a separate Pagefind index for each language. The 3D tape, preview, and full article share an identifier. The generated catalog links to both documents and individual passages. A persistent playback shell owns the music session while the reading document changes, and the browser history tracks navigation. This division lets users read several articles without resetting the current track.

## Résumé highlights

- Built a bilingual Unreal Engine and game-design archive with Astro, Pagefind full-text search, and GitHub Pages deployment.
- Connected a Three.js archive, static documents, and persistent audio through shared article identifiers, with explicit handling for browser history and playback lifecycle.
