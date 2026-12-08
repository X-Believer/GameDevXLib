---
title: "Why Does a Loop Gain an Extra Beat After Repacking When No Keyframe Changed?"
subtitle: "Follow an animation from its source file to its frame range, loop setting and asset identifier."
kind: "章节研读"
group: "游戏引擎架构 · 英文第三版"
categories: ["books","engine"]
sourceAuthors: ["Jason Gregory"]
keywords: "animation metadata asset database importer frame range loop cache"
status: "第三版公开样章选节研读"
sources: [{"label":"Game Engine Architecture, third edition · asset database example","url":"https://api.pageplace.de/preview/DT0400.9781351974288_A36190729/preview-9781351974288_A36190729.pdf#page=84"}]
---

A short run looks fine in the animation tool, yet in the build the left foot seems to pause slightly each time the cycle loops. To narrow down what changed, separate the authoring file that stores the animator's keyframes from the clip the game plays, which is cut out as a range from that file. In the public sample of the third edition of *Game Engine Architecture*, Jason Gregory uses the resource database to show how those entries correspond; the discussion here stays focused on clip boundaries and looping conventions.

<span id="what-lives-outside-the-source-file" aria-hidden="true"></span>

## Metadata Outside the Source File That Shapes the Clip

When Gregory uses an animation clip to illustrate the role of an asset database, details such as the asset ID, authoring file, first and last frames, and loop flag all matter to the tools or runtime. Comparing the source files alone cannot establish that two cooked clips are equivalent. [Public sample, section 1.7.4, printed pp. 64–65](https://api.pageplace.de/preview/DT0400.9781351974288_A36190729/preview-9781351974288_A36190729.pdf)

<span id="one-boundary-convention-can-add-a-frame-to-a-footstep" aria-hidden="true"></span>

## How Range Boundaries and Loop Rules Add a Frame to a Footstep

Consider a loop defined over `[10,20)`, a total of ten frames. If a new importer includes the end frame, it exports eleven frames instead. When frame 20 duplicates frame 10 in the source, the same pose appears twice in succession across the loop boundary. The artist sees no extra motion in the DCC application, and the player may be following its loop settings correctly; the discrepancy comes from how the build interprets the range.

For diagnosis, record the playback length next to the range shown in the tool. An animator may leave frame 20 in the source as a guide to the loop, and whether the exported clip includes it depends on your range convention. Put the first and last poses side by side and check whether the player sees the same pose twice before changing the animation itself.

<span id="change-one-piece-of-metadata-and-watch-what-rebuilds" aria-hidden="true"></span>

## Isolating Metadata Dependencies and Cache Behavior

To isolate the metadata dependency, duplicate a test clip, retain its source file, give it a distinct ID, and change its end frame. Record the exported frame count, final pose, and entries the builder actually rebuilds. If the duplicate stays untouched, check whether the cache includes the clip range among its inputs, whereas changing an unrelated animation should leave both clips unchanged.
