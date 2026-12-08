---
title: "How Clair Obscur: Expedition 33 Lets Designers Build New Skills on Their Own"
subtitle: "Sandfall traces the path from an animation's hit frame to buff lifetimes and world-map tools, using Unreal's existing systems."
year: "2026"
kind: "GDC 精读"
group: "GDC 2026"
categories: ["gdc","design","engine"]
speakers: ["Tom Guillermin","Florian Torres"]
keywords: ["Clair Obscur","Expedition 33","Unreal Engine","Blueprints","Sequencer","abilities","data validation","navigation mesh"]
status: "全场转录精读"
sources: [{"label":"Official GDC recording and YouTube transcript","url":"https://www.youtube.com/watch?v=BLUbu8he0og"},{"label":"GDC 2026 · Session and speaker","url":"https://schedule.gdconf.com/speaker/torres-florian/80854"},{"label":"Tom Guillermin · Production retrospective","url":"https://blog.playstation.com/2026/03/11/how-the-clair-obscur-expedition-33-dev-process-powered-creative-design-freedom/"}]
related: ["tga-2025-clair-obscur-expedition-33","gdc-2021-alpha-point","gdc-2024-johanas-hifi-rush-rhythm"]
---

When building an enemy charge attack, each discipline brings a different constraint: the animator wants a readable windup, the combat designer needs a parry window right at impact, and varying encounter layouts change how far the attacker has to travel. In Clair Obscur: Expedition 33, these moving parts converge inside a single skill asset that designers can preview directly. At GDC 2026, Sandfall's Tom Guillermin and Florian Torres explained how a team of just four in-house programmers supported content production alongside external partners including the publisher and porting teams. Drawing on the complete English automatic transcript of the official recording from 00:02 through the closing Q&A at 59:32, this breakdown examines the workflows that enabled designers to iterate independently. [Official recording and transcript panel](https://www.youtube.com/watch?v=BLUbu8he0og) · [Guillermin's production retrospective](https://blog.playstation.com/2026/03/11/how-the-clair-obscur-expedition-33-dev-process-powered-creative-design-freedom/) · [52:26, the parallel engine upgrade branch](https://www.youtube.com/watch?v=BLUbu8he0og&t=3146s)

<span id="a-sequence-cues-the-impact-and-the-skill-blueprint-defines-its-effects" aria-hidden="true"></span>

## Cue Impact on a Timeline, Define Effects in Blueprints

Keeping cross-disciplinary edits from colliding starts with a shared execution entry point. In this setup, many skills trigger a Level Sequence whose keyframes call back into the skill's own effect logic. In the marking-shot example shown during the talk, the outcome of a timed input scales the final damage before the skill applies a mark to the target. Because dynamic bindings can point the sequence directly to a character already standing in the encounter, designers can preview animations, camera cuts, and visual effects together in context. [28:34, the common skill entry point](https://www.youtube.com/watch?v=BLUbu8he0og&t=1714s) · [30:19, binding a character already in the scene](https://www.youtube.com/watch?v=BLUbu8he0og&t=1819s)

Close-range traversal uses a similar separation between timing and spatial distance. The script sets the start and end points of the move, while a curve drives normalized progress from zero to one. That lets movement speed adapt to different combat distances while preserving the exact dodge or parry timing players have already learned. The approach holds up well in turn-based encounters where authored travel distances and durations stay within a predictable range. If a graybox recording shows long-distance charges moving so fast they look like teleports, the recommended fix is to author a separate move for that range rather than cutting the player's reaction window. [33:02, keeping the impact time across different distances](https://www.youtube.com/watch?v=BLUbu8he0og&t=1982s)

<span id="give-authors-a-way-to-find-their-own-errors" aria-hidden="true"></span>

## Pair Authoring Freedom with Validation and Reversible State

Opening up content tools only saves time if designers can trace their own mistakes without programmer hand-holding. The team wrapped quest, party, and inventory queries into readable nodes and exposed straightforward hooks for recurring asynchronous waits. On the safety side, automated validation checks both static data assets and specific instances placed inside levels. The speakers noted that their error reporting evolved from passive logs to on-screen text, and eventually to blocking alerts for critical failures—once a screen fills up with diagnostic lines, brand-new errors still get lost in the noise. [17:20, the designer-facing API](https://www.youtube.com/watch?v=BLUbu8he0og&t=1040s) · [21:25, validating instances](https://www.youtube.com/watch?v=BLUbu8he0og&t=1285s) · [23:30, surfacing critical failures](https://www.youtube.com/watch?v=BLUbu8he0og&t=1410s)

Underlying combat systems require the same defensive structure, particularly when stacking temporary effects. If two turn-based buffs overwrite the same character property directly, the first one to expire has no safe way to restore the previous value. Instead, the team tracked individual modifiers so each could be removed cleanly by source. Teams prototyping a similar system can verify it by applying two effects with different durations, removing them in reverse order, and checking that natural turn expiry and manual removal return the stat to the exact same state. [35:25, reversing a buff's changes](https://www.youtube.com/watch?v=BLUbu8he0og&t=2125s)

<span id="reuse-the-ordinary-level-systems-and-spend-time-on-what-is-new" aria-hidden="true"></span>

## Reuse Core Level Systems, Spend Engineering Time on New Problems

Another way the small engineering team protected its bandwidth was by avoiding duplicate infrastructure for the world map. Overland exploration kept the exact same combat, dialogue, loot, and transition systems used in regular levels, switching movement modes mainly by adjusting camera settings, physics parameters, and available actions. [38:13, the systems reused on the world map](https://www.youtube.com/watch?v=BLUbu8he0og&t=2293s) Engineering effort went instead toward solving a genuinely new problem: determining where a flying mount could land safely. The solution combined a separate navmesh—giving the larger mount extra edge clearance—with a downward query to verify legal landing terrain nearby. Edge cases were patched using standard trigger volumes, while World Partition streamed the underlying data alongside the map. [43:07, choosing a landing area](https://www.youtube.com/watch?v=BLUbu8he0og&t=2587s)

That division of labor mirrors the skill pipeline: programmers maintain a reusable rule set, and content authors use existing tools to handle rare exceptions rather than hand-authoring permissions across an entire map. Still, fast iteration inside the editor does not eliminate the need for end-to-end verification. As the speakers pointed out, a build farm cut their full packaging time from roughly two and a half hours down to about 50 minutes—a major improvement, yet one that still requires teams to budget time for testing packaged builds. [13:15, full packaging time](https://www.youtube.com/watch?v=BLUbu8he0og&t=795s)
