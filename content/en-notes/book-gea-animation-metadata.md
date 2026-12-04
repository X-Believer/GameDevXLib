---
title: "Why does a repacked animation skip a beat when none of its keys changed?"
subtitle: "Follow an animation from its source file to its frame range, loop setting and asset identifier."
kind: "章节研读"
group: "游戏引擎架构 · 英文第三版"
categories: ["books","engine"]
sourceAuthors: ["Jason Gregory"]
keywords: "animation metadata asset database importer frame range loop cache"
status: "第三版公开样章选节研读"
sources: [{"label":"Game Engine Architecture, third edition · asset database example","url":"https://api.pageplace.de/preview/DT0400.9781351974288_A36190729/preview-9781351974288_A36190729.pdf#page=84"}]
---

Imagine a short run that looks fine in the animation tool. In the build, the left foot seems to pause each time the run loops. First separate the file that stores the animator's keyframes from the clip the game plays, which can be a range cut out of that file. In the public sample of the third edition of Game Engine Architecture, Jason Gregory uses the resource database to explain how such items correspond. The example here concerns the clip boundary and its looping rule.

## What lives outside the source file?

Gregory uses an animation clip to explain the role of an asset database. The asset ID, authoring file, first and last frames, and loop flag all matter to the tools or runtime. Comparing the source files alone cannot establish that two cooked clips are equivalent. [Public sample, section 1.7.4, printed pp. 64–65](https://api.pageplace.de/preview/DT0400.9781351974288_A36190729/preview-9781351974288_A36190729.pdf)

## One boundary convention can add a frame to a footstep

Consider a loop defined over [10,20), a total of ten frames. If a new importer includes the end frame, it exports eleven. If frame 20 duplicates frame 10 in the source, the same pose appears twice in succession across the loop boundary. The artist sees no extra motion in the DCC application, and the player may be following its loop settings correctly. The discrepancy comes from how the build interprets the range.

For diagnosis, record the playback length next to the range shown in the tool. An animator may leave frame twenty in the source as a guide to the loop. Whether the exported clip includes it depends on your range convention. Put the first and last poses side by side and check whether the player sees the same pose twice before changing the animation itself.

## Change one piece of metadata and watch what rebuilds

Duplicate a test clip, retain its source file, give it a distinct ID and change its end frame. Record the exported frame count, final pose and entries the builder actually rebuilds. If the duplicate stays untouched, check whether the cache includes the clip range among its inputs. Changing an unrelated animation should leave both clips unchanged. Together these cases isolate the metadata dependency.
