---
title: "GameDevXLib | UE Study Archive"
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

When looking up a GAS study record, a reader can either jump straight into a target passage from search results or pick a cassette tape inside a 3D archive before opening the full text. GameDevXLib is the web engineering layer connecting those reading paths: Unreal Engine forms the core of its source-code studies and experiments, while the site itself runs on Astro, Three.js, and browser APIs.

<span id="one-article-several-paths-in" aria-hidden="true"></span>

## Shared Identifiers and a Persistent Playback Shell

During static generation, Astro reads Markdown files along with their metadata, builds separate Chinese and English pages, and generates a dedicated Pagefind full-text search index for each language. To keep both discovery entry points aligned, the 3D cassette tape, preview card, and full article all share a single identifier, while the generated catalog preserves direct links to both full documents and individual passages.

At runtime, document navigation and audio playback are separated across distinct lifecycle layers. A persistent playback shell owns the background music session while the reading document swaps inside an updatable view, and browser history tracks each navigation step. Decoupling the audio session lifecycle from article routing allows readers to move across multiple study articles without resetting their current track.

<span id="résumé-highlights" aria-hidden="true"></span>

## Engineering Summary and Résumé Highlights

When summarizing the architecture and deployment of this bilingual archive, the core implementation covers two main engineering outcomes:

- Built a bilingual Unreal Engine and game-design archive with Astro, Pagefind full-text search, and GitHub Pages deployment.
- Connected a Three.js archive, static documents, and persistent audio through shared article identifiers, with explicit handling for browser history and playback lifecycle.
