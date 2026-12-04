---
title: "Two sets of item icons overlapped in Teamfight Tactics. Why reissue only the mobile client?"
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

## What exactly is the problem with the wrong equipment that the player has seen?

When Teamfight Tactics added Radiant Items, mobile players saw an old Shadow Item image overlaid on top of the new art. The overlap could point investigation toward the item logic, but the team traced it to artwork stored on the device. The change had landed in both the live and upcoming builds, so the mobile clients needed a new release. The desktop client did not have this artwork issue. [Bug 2: Mobile Art Assets](https://www.riotgames.com/en/news/bug-blog-tft-bugs-and-patches)

## First, determine what is missing on the device, and then decide how to release it.

In the system described in this article, Lua is responsible for handling logic related to when skills take effect. The Game Data Server stores the original values, while the client holds the artistic resources. Even if the server can adjust equipment based on the correct attack value, it still cannot replace incorrect layers with a single numerical fix. Conversely, a misconfiguration in values does not necessarily require every player to download the entire client. Which layer is affected by a single fix determines who needs new data and which older versions may still be encountered. [Game Data and Patches: Instructions for Mobile Submission](https://www.riotgames.com/en/news/bug-blog-tft-bugs-and-patches)

## Performing acceptance checks twice for the same item

In the online prototype, first correct the bonus value of a item, then make its rarity border display two layers. Have the client show the item image, description text, and settlement results separately. Write "value owner, image owner, affected end, version combinations to be rechecked after fixing" on two tickets. If the responses on the two tickets are exactly the same, it indicates that the team has not yet understood the true boundaries between the client and the server during the release process.
