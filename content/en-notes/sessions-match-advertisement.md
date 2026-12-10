---
title: "Your Friend Hosted a Match, So Why Can't Your Session Browser Find It?"
subtitle: "Separate a room the platform did not return from one the menu discarded when filtering by match type."
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions LAN presence session advertising MatchType search filtering lobby discovery"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Host advertisement settings", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L42-L54"}, {"label": "Search request settings", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L63-L82"}, {"label": "Choosing a match type among results", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

When a playtester reports that your newly created lobby never shows up in their server browser, an end-of-search message saying "search finished" hides two completely different failure modes. Either the underlying platform never returned the session to the client, or the platform returned it and the menu's filtering logic rejected it. Looking only at an empty UI list makes both paths look identical.

<span id="what-did-the-host-publish-and-the-guest-query" aria-hidden="true"></span>

## Aligning Host Advertisements with Guest Queries

Before the UI menu can filter sessions by game mode, the host and the searching client must operate within compatible platform discovery boundaries. In the pinned version of the plugin, both sides configure their session parameters independently:

* **Host advertisement settings**: The creation logic determines LAN mode based on whether the active subsystem is `NULL`. It also configures public connections, advertisement visibility, presence, and the lobby option when available, while broadcasting the selected game mode under the `MatchType` key. [Host advertisement settings](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L42-L54)
* **Guest search settings**: The searching client independently resolves LAN mode for its query, applies a presence condition, and caps the maximum number of returned results. [Search request settings](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L63-L82)

The platform must return compatible candidates from these queries before the menu layer can filter them. Keep in mind that this behavior reflects a specific pinned commit of the plugin; different engine versions or online services require separate verification.

<span id="count-twice" aria-hidden="true"></span>

<span id="where-to-follow-along" aria-hidden="true"></span>

## Isolating the Bottleneck with Two Counts

To separate platform discovery from menu-level filtering, split a single search operation into two distinct counts: the total candidates returned by the platform and the subset matching your menu's expected value. You can diagnose the pipeline by hosting two test rooms configured with different `MatchType` values and checking the numbers:

1. **Zero candidates returned**: If the platform yields no sessions at all, verify the network environment and basic search settings such as LAN and presence flags before inspecting game mode filters.
2. **Two candidates returned, zero matches**: The platform found both test sessions, but neither carried the expected value, pointing directly to a mismatch in the advertised key name or value.
3. **One matching candidate, no world transition**: Once a session passes the filter, failure to load into the match shifts the investigation downstream to the join session callback and address resolution. [Choosing a match type among results](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120)

Following Along in the Course Material

Developers looking to cross-check the codebase against the session lifecycle can follow the plugin chapter of the course: lessons 4 and 5 introduce the Online Subsystem and session flow (captions through 09:32 and 06:06), while lesson 11 revisits the advertised `MatchType` configuration near 07:10 (through 21:20).
