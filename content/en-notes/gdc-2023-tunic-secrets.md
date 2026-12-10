---
title: "Redrawing the Mental Map: How TUNIC’s Secrets Reshape Spatial Understanding"
subtitle: "How can the same steps lead most people towards the wooden stick, while only a few discover the dangerous side path? Explore the relationship between hints, pathways, and player knowledge with Andrew Shouldice."
kind: "GDC 精读"
group: "GDC 2023"
year: "2023"
categories: ["gdc", "design"]
keywords: ["TUNIC", "Tunic", "little fox", "Andrew Shouldice", "Level design", "explore", "secret", "soft threshold", "instruction manual", "Playtest", "Accessibility", "puzzle"]
speakers: ["Andrew Shouldice"]
status: "全场转录精读"
related: ["gdc-2023", "gdc-2008-portal", "gdc-2020-baba-rules"]
sources: [{"label": "GDC Vault · 2023 Event Schedule and Full Videos", "url": "https://www.gdcvault.com/play/1029384/-TUNIC-This-Was-Here"}, {"label": "Original Player for the Conference · English Subtitles", "url": "https://gdcvault.blazestreaming.com/?id=8b6871c16f5947af945016dfe6c65592"}, {"label": "Andrew Shouldice · The Making of Instructions", "url": "https://blog.playstation.com/2022/09/21/the-creation-of-tunics-invaluable-in-game-manual/"}]
---

TUNIC is a top-down action-adventure game in which players control a small fox exploring ancient ruins, searching for equipment and scattered pages of an in-game instruction manual. Many paths and mechanics are available from the very beginning, yet players only recognize them through clues discovered later—revelations that both unlock shortcuts and reshape their understanding of familiar spaces.

This analysis draws on the complete English transcript of creator Andrew Shouldice’s GDC 2023 talk, spanning from his opening introduction to the closing Q&A and acknowledgments. All timestamps referenced follow this recording, supplemented by his 2022 authored article to cross-reference details regarding the manual's creation. [Conference Player · English Subtitles Available](https://gdcvault.blazestreaming.com/?id=8b6871c16f5947af945016dfe6c65592)

<span id="first-let-the-players-encounter-two-things-separately-and-then-let-them-explain-each-other" aria-hidden="true"></span>

## Three Stages of Cognition and Pacing Reveals

During his GDC 2023 talk, developer Andrew Shouldice outlined a three-stage cognitive model used to organize his design thinking: first, players do not even know a problem exists; second, they recognize an anomaly and can formulate a specific, unresolved question; and third, they resolve that question through observation or action. Rather than serving as a rigid mathematical formula to predict the exact second a player will experience an epiphany, this model acts as a pacing tool to regulate how information is distributed.

<time id="tunic-0728" datetime="PT7M28S"><code>07:28</code></time>

Presenting both the mystery and its solution simultaneously robs the player of that epiphany. Consider the game’s obelisks and purple energy lines: early on, players encounter both elements separately, establishing isolated visual anchors that prompt quiet curiosity. Only later in the journey do players witness a connection that reveals how one powers the other, closing the cognitive loop. Had the obelisks and lines lit up together during their very first appearance, players would have simply categorized them as a single, mundane piece of machinery. During level blockout reviews, designers can audit this pacing by drawing three distinct boxes on their map: "First encounter with A," "First encounter with B," and "B explains A." If all three boxes end up inside the same room, the design is likely giving away its secrets too early.

<time id="tunic-1556" datetime="PT15M56S"><code>15:56</code></time>

<time id="tunic-1624" datetime="PT16M24S"><code>16:24</code></time>

<span id="why-should-one-pursue-different-discovery-rates-when-starting-with-a-wooden-stick-and-entering-a-dangerous-area-in-advance" aria-hidden="true"></span>

## Sightlines and Self-Validating Spatial Rules

TUNIC’s opening sequence masterfully demonstrates how leading sightlines can set up a dramatic spatial reversal later on. Shortly after descending the initial steps, the fox approaches an alcove housing a wooden stick. While mechanically possible to miss, the team set a design target for roughly 99% of first-time players to claim this weapon, layering a winding path, an awning over the doorway, focused lighting, and subtle localized animation to naturally funnel attention inside.

<time id="tunic-3555" datetime="PT35M55S"><code>35:55</code></time>

<time id="tunic-3609" datetime="PT36M9S"><code>36:09</code></time>

Consider a bridgehead example from the game: as players descend a set of steps, their attention is drawn toward an enticing item across the bridge, while a hidden side path—permanently open and leading to a high-risk area—sits quietly to the side. Shouldice noted that he aimed for roughly a 15% discovery rate on a player's first visit. Because this represents an intentional design target rather than verified playtest metrics, it should not be treated as a measured success rate. Later, when players emerge from the opposite end of this passage, they gain a fresh perspective on how the initial sightline obstruction worked; however, given varied exploration paces, no specific timeframe can be assigned to this return trip, nor should it be assumed as a mandatory route for every player. [Conference recording, 35:27–37:34](https://www.gdcvault.com/play/1029384/-TUNIC-This-Was-Here) · [Return Example 37:02](#tunic-3702)

<time id="tunic-3626" datetime="PT36M26S"><code>36:26</code></time>

<time id="tunic-3644" datetime="PT36M44S"><code>36:44</code></time>

The reward here is far more valuable than a convenient shortcut; it plants a testable hypothesis in the player’s mind: "Areas previously obscured by perspective might actually hide real entrances." Capitalizing on this realization, the developers placed similar searchable spots right near the exit so players could immediately apply their new intuition. Addressing concerns that this might encourage tedious wall-hugging across every inch of the map, Shouldice noted that similar hiding spots share recurring, subtle visual cues. After stumbling across a few of them, players internalize this environmental vocabulary, narrowing their search to plausible spots while preserving the thrill of accidental discovery.

<time id="tunic-3702" datetime="PT37M2S"><code>37:02–37:34</code></time>

<time id="tunic-5244" datetime="PT52M44S"><code>52:44–53:10</code></time>

<span id="being-able-to-walk-over-something-and-knowing-that-you-can-walk-over-it-are-two-different-things" aria-hidden="true"></span>

## Soft Gates, Hidden Inputs, and Manual Restraint

Beyond hiding pathways behind isometric perspective, TUNIC applies this same delayed-realization philosophy to combat encounters and foundational controls. On one narrow ledge, a heavily shielded enemy acts as a natural soft gate. Under the intended progression, players return later with specific tools to bypass the foe or yank them off the platform. Yet, players with a sharp grasp of terrain geometry, enemy stagger states, and existing consumables can break sequence early—bombing the enemy from higher ground, freezing them to drop their guard, or flanking from the opposite side of the world. Supporting these early sequence breaks requires downstream area states and return paths to remain resilient enough that entering out of order never breaks game logic.

<time id="tunic-2849" datetime="PT28M49S"><code>28:49</code></time>

<time id="tunic-2917" datetime="PT29M17S"><code>29:17–29:40</code></time>

<time id="tunic-2929" datetime="PT29M29S"><code>29:29</code></time>

Similar restraint governs a hold-button mechanic that is active from the opening frame. Hoping most players would uncover this ability much later, the team tucked minor rewards into spots where an accidental button hold might occur early on, only explaining the mechanic explicitly via a two-page manual spread when progression strictly demanded it. Locking players inside a tutorial room, forcing them to pick up a page, and requiring the input to open a door would trick them into believing the paper just unlocked a new skill. When crafting hidden mechanics, designers must continually ask whether the action is genuinely possible before the player reads the clue, and how the game proves that fact.

<time id="tunic-3206" datetime="PT32M6S"><code>32:06</code></time>

<time id="tunic-3255" datetime="PT32M55S"><code>32:55</code></time>

To ensure these scattered manual pages felt like a well-worn physical artifact, the team went to extraordinary lengths during production. As Shouldice detailed in a 2022 authored article, they constructed a blank physical booklet, manually folding corners, tearing edges, patching rips, and adding stains before scanning every page. By separating the physical wear layers from the text layers, all 27 localized languages could share the exact same weathered paper base, preserving tactile immersion while keeping critical hints and input diagrams crisp and independently adjustable. [Speaker's original text, physical object scanning, and localization](https://blog.playstation.com/2022/09/21/the-creation-of-tunics-invaluable-in-game-manual/)

<span id="the-final-qa-provides-two-production-judgments" aria-hidden="true"></span>

## Production Scheduling and Safeguarding Against Input Failure

In a resource-constrained development cycle, is it worth investing production time into secrets only a fraction of players will ever see? While the GDC talk did not offer a strict budget ratio, the studio’s workflow suggests a practical answer: terrain shortcuts and regional interconnects were iterated upon continuously alongside core action-adventure traversal, whereas many late-game puzzle concepts were conceived early on but implemented in a concentrated burst late in development. Rather than cutting secret content blindly based on projected discovery rates, production schedules should distinguish between secrets deeply woven into the level skeleton—which require early structural integration—and standalone puzzle solutions that can be safely slotted in near the end.

<time id="tunic-5026" datetime="PT50M26S"><code>50:26</code></time>

<time id="tunic-5038" datetime="PT50M38S"><code>50:38</code></time>

During the Q&A session, an audience member using an older Xbox controller noted that even after deducing the correct directional sequence, he struggled to tell whether an attempt failed due to a D-pad misinput or an incorrect solution. This individual anecdote should not be extrapolated into broad statistics of widespread early-launch failures among older controllers, nor used to diagnose specific hardware cross-talk issues. In response, Shouldice mentioned that an input assistance feature had already been added post-launch, allowing players to enter directional inputs step-by-step and backspace to correct errors—a feature implemented prior to the talk rather than created in response to this attendee. The takeaway for our own level design is clear: playtests should track "deduction failures" separately from "execution failures," ensuring accessibility tools remove mechanical friction without solving puzzles for the player.

<time id="tunic-5915" datetime="PT59M15S"><code>59:15</code></time>

<time id="tunic-5926" datetime="PT59M26S"><code>59:26–59:39</code></time>

<span id="ue-greybox-exercise-how-to-determine-if-players-have-actually-found-a-shortcut" aria-hidden="true"></span>

## A Lightweight Greybox Prototype and Reference Index

To validate this "sightline diversion—reverse exit—rule transfer" loop early in pre-production, designers can build a three-minute greybox loop in Unreal Engine. Place an enticing supply pickup just past a bridge on the outbound main path, hide an unobstructed side branch right beside the bridge, and loop the end of the main path back through the reverse exit of that side branch, capping it with a purely cosmetic collectible that grants no statistical advantage. Run a controlled A/B test that changes only the placement of the bridgehead pickup while keeping branch width, collision volumes, camera angles, and movement speed strictly identical across two groups of first-time players.

Building on these mechanics, we have outlined a greybox observation plan in Unreal Engine (UE) that has not yet been executed and currently holds no live playtest data. For quantitative tracking, we plan to record the number of unique players arriving at the bridgehead for the first time alongside those who immediately enter the hidden side path, using this shared denominator to compare A/B variants that alter only supply placements; entries made during subsequent return trips will be logged separately.

For post-session interviews and behavioral observation, once players emerge from the reverse direction, we will ask which parts of the earlier route seem worth re-examining and observe whether they begin probing similar wall corners. While these actions can support an interpretation of rule transfer, physical behavior alone cannot definitively prove a player's internal mental model. We will also ask when they believe the side path became accessible, using a fresh save demonstration to distinguish between recognizing that the path was open from the start versus mistakenly assuming a collectible triggered it. This proposal will be accompanied by floor plans, dual supply-placement diagrams, and a first-visit/return-trip tracking table to establish precisely which observations would prompt us to retain or adjust our visual guidance.

| What to Record | distinct cases |
| --- | --- |
| Number of independent players who entered Qiaotou for the first time, and how many of them entered the branch road on the spot | Compare whether the supply locations have changed by using the same denominator. Those discovered during the return trip will be noted separately. |
| After exiting the reverse direction, have the player point out where on the old road there is still worth investigating, and then observe where he went. | It is more indicative of a player's ability to learn transferable clues to be able to actively identify and verify a location similar to a corner of a wall. |
| Ask "When can I use this path" and then let the player experience a brand-new save file demonstration. | It can be observed a type of visual representation issue: collisions are always enabled, but players assume that the objects they just picked up have opened the doors. |

For readers wishing to cross-reference the exact source phrasing, an editor-curated collapsible table titled "18 Official English Subtitle Verifications" is appended at the end of this post. Its left column maps directly to specific paragraphs in this article, while the right column references the corresponding official VTT subtitle snippets—simply scrub the official video player’s timeline to the matching timestamp to inspect the original delivery.

<details>
<summary>Verify the official English subtitles at 18 locations based on the recording time.</summary>

The time link refers to the discussion in this article. In the right column, you can view the subtitles for the VTT fragments near the corresponding moments. [official player](https://gdcvault.blazestreaming.com/?id=8b6871c16f5947af945016dfe6c65592)The progress bar should be selected at the same moment.

| Timepoint of this article | subtitle clip |
| --- | --- |
| [07:28](#tunic-0728) | [Three Stages of Secret Development](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_75.vtt) |
| [15:56](#tunic-1556) | [square monument and lines on the ground](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_159.vtt) |
| [16:24](#tunic-1624) | [Square Monument and Route Convergence](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_164.vtt) |
| [28:49](#tunic-2849) | [Definition of Soft Threshold](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_288.vtt) |
| [29:17–29:40](#tunic-2917) | [Response methods of guards](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_293.vtt) |
| [29:29](#tunic-2929) | [Overlook attack or bypass](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_295.vtt) |
| [32:06](#tunic-3206) | [Why do speakers care about the illusion of unlocking?](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_321.vtt) |
| [32:55](#tunic-3255) | [Cross-page hint](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_329.vtt) |
| [35:55](#tunic-3555) | [stick](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_359.vtt) |
| [36:09](#tunic-3609) | [99%](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_361.vtt) |
| [36:26](#tunic-3626) | [About 15% of the branches](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_364.vtt) |
| [36:44](#tunic-3644) | [Stairs, Bridges, and Props](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_367.vtt) |
| [37:02–37:34](#tunic-3702) | [Rediscovery after the return journey](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_370.vtt) |
| [50:26](#tunic-5026) | [Regional Design](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_504.vtt) |
| [50:38](#tunic-5038) | [Implementation of later puzzles](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_506.vtt) |
| [52:44–53:10](#tunic-5244) | [Q&A on Brute Force](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_530.vtt) |
| [59:15](#tunic-5915) | [Audience's questions](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_592.vtt) |
| [59:26–59:39](#tunic-5926) | [Speaker's response](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_595.vtt) |

</details>
