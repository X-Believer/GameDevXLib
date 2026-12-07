---
title: "Two Sets of Item Art Overlapped in Teamfight Tactics—Why Re-release Only the Mobile Client?"
subtitle: "Using equipment at level 11.15 to display faults requires understanding the boundaries between different versions of the game: server-side rules, game mechanics, and local graphics all have their own release paths."
kind: "行业报道"
group: "Riot Games · 线上质量复盘"
year: "2021"
categories: ["industry", "engine"]
sourceAuthors: ["Alex Sherrell", "Gavin Jenkins"]
keywords: "Teamfight Tactics TFT Hotfix, Cross-platform, Patch Release, Resource Version QA, Mobile Version"
status: "质量与工程团队原文专题研读 · Game Data and Patches、Bug 2"
sources: [{"label": "Alex Sherrell、Gavin Jenkins · Bug Blog: TFT Bugs and Patches", "url": "https://www.riotgames.com/en/news/bug-blog-tft-bugs-and-patches"}]
---

When players opened their item panel mid-match, an old Shadow Item icon appeared overlaid directly on top of the new Radiant Item artwork, stacking two visual layers in a single slot. Seeing two icons collide on screen naturally points an investigation toward item logic, yet the root cause of this bug had nothing to do with combat calculations.

<span id="what-exactly-is-the-problem-with-the-wrong-equipment-that-the-player-has-seen" aria-hidden="true"></span>

## Where Did the Bug Actually Live?

When Teamfight Tactics introduced Radiant Items, this icon overlap affected mobile players while the desktop client remained free of the artwork issue. Tracing the defect revealed that the fault resided in the local artwork files stored directly on mobile devices rather than in item behavior rules. Because the problematic asset change had already landed in both the live build and upcoming builds, fixing the visual overlap required shipping a new release specifically for the mobile clients. [Bug 2: Mobile Art Assets](https://www.riotgames.com/en/news/bug-blog-tft-bugs-and-patches)

<span id="first-determine-what-is-missing-on-the-device-and-then-decide-how-to-release-it" aria-hidden="true"></span>

## Check What Is Missing on the Device Before Deciding How to Ship

Understanding why a single hotfix cannot resolve every in-game defect requires looking at how responsibilities are divided across the runtime architecture. In the system described in the article, Lua handles gameplay logic such as when skills take effect, the Game Data Server stores the original numerical values, and the client holds the artistic resources locally.

That separation dictates what a hotfix can and cannot reach. Even when the server calculates combat using the exact right attack value for an item, a single numerical fix cannot reach onto a player's device and swap out corrupted or overlapping image layers. Conversely, a misconfiguration in raw numerical data does not necessarily force every player to download an entire new client build. Which architectural layer a fix touches determines both who needs to receive updated data and which older client versions might still encounter that new data in the wild. [Game Data and Patches: Instructions for Mobile Submission](https://www.riotgames.com/en/news/bug-blog-tft-bugs-and-patches)

<span id="performing-acceptance-checks-twice-for-the-same-item" aria-hidden="true"></span>

## Run Two Separate Acceptance Checks on the Same Item

To test whether a team truly understands the release boundaries between client and server, developers can run a two-part acceptance exercise on a single item inside an online prototype.

Start by intentionally setting the item's bonus value to an incorrect number, then separately alter its presentation so its rarity border renders two overlapping layers, configuring the client to display the item image, description text, and combat settlement results independently. Next, document both defects across two separate tickets by answering four specific questions for each:

* **Value owner**: Which side controls and serves the underlying numerical attribute.
* **Image owner**: Where the visual asset or layer causing the rendering defect resides.
* **Affected end**: Which platform or client build exhibits the broken behavior.
* **Version combinations to be rechecked after fixing**: Which pairings of old and new client/server builds must be verified once the patch goes out.

If the answers written on both tickets turn out to be identical, the team has not yet established a clear operational boundary between client and server releases.
