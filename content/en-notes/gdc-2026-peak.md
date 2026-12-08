---
title: "How PEAK Uses a Single Stamina Bar to Make Two Players Decide the Route Together"
subtitle: "Nick Kaman reflects on a 28-day joint development process. Backpacks, single-volume guides, ghosts, and daily challenges provide reasons for teammates to communicate at different times."
kind: "GDC 精读"
group: "GDC 2026"
year: "2026"
categories: ["gdc", "design"]
keywords: ["PEAK", "Nick Kaman", "Aggro Crab", "Landfall", "Collaborative Design", "Energy Bar", "Daily Map", "Game Jam", "prototype"]
speakers: ["Nick Kaman"]
status: "全场转录精读"
related: ["gdc-2026", "gdc-2009-left-4-dead", "design-blockout-playtest"]
sources: [{"label": "GDC Vault · Official Sessions, Speakers, and Videos", "url": "https://www.gdcvault.com/play/1035941/Putting-the-Friends-in-Friendslop"}, {"label": "GDC Vault · English Subtitles Conference Player", "url": "https://gdcvault.blazestreaming.com/?id=eb299ce786644681937fb41764f4635a"}, {"label": "Another interview with Game Developer Beth Elderkin and Sam Carlisle", "url": "https://www.gamedeveloper.com/production/gdc-side-quest-exploring-co-development-opportunities-with-sam-carlisle"}]
---

Standing at the base of a rock face, your remaining stamina is only enough for a short climb. A teammate with plenty of stamina left has two options: climb ahead alone, or take an item off your back so you can reach the next ledge. PEAK is designed to make that second option visible and give a partner a reason to pause for it. At the GDC 2026 indie track, Aggro Crab’s Nick Kaman traced how this dynamic took shape. This archive entry follows the complete English captions from the official conference player.

**[Play the official GDC live recording (30:10)](https://gdcvault.blazestreaming.com/?id=eb299ce786644681937fb41764f4635a)**　[Viewing Sessions and Speakers](https://www.gdcvault.com/play/1035941/Putting-the-Friends-in-Friendslop)

When reviewing a specific moment, select the minutes and seconds noted in the text on the player's progress bar. To share a note tied to a particular segment, copy the "Location in This Article" link from the subtitles index at the end of this page.

<span id="the-decision-made-on-the-third-day-also-posed-a-test-challenge-for-developers" aria-hidden="true"></span>
## Turning Inventory Trade-Offs into a Shared Climbing Problem

By the second day of development, the team already had a character capable of climbing walls.

<time id="peak-1045" datetime="PT10M45S"><code>10:45</code></time> On the third day, they made hunger, injuries, and the weight of carried items occupy the same stamina bar. The more space those conditions took up, the shorter the segment of stamina left for climbing. As a result, keeping or offloading a single item directly determined whether a player could finish climbing the wall in front of them, while the teammate who took the item had to carry its weight. This rule set placed inventory decisions directly onto the terrain both players had to cross.

<time id="peak-1112" datetime="PT11M12S"><code>11:12</code></time> By day seven, playable prototypes for networking, ragdolls, and ropes were ready for testing. Kaman recalled that ropes still had serious issues at that stage, yet the team could already judge whether a new idea was worth pursuing.

<time id="peak-1146" datetime="PT11M46S"><code>11:46</code></time> They evaluated new ideas against two questions: What will players look for or avoid on the walls, and will it add or remove states that occupy the stamina bar? Those two criteria allowed team members to prototype and test ideas independently.

<time id="peak-1320" datetime="PT13M20S"><code>13:20</code></time> By day 28, the core experience had reached the volcanic area, while menus, interfaces, the full game flow, and badges were completed over the following months.

<time id="peak-1416" datetime="PT14M16S"><code>14:16</code></time> Kaman counted the total cycle from initial discussions to release as four and a half months.

<span id="whoever-touches-the-item-can-read-the-information" aria-hidden="true"></span>
## Asymmetric Access to Items and Information

<time id="peak-1538" datetime="PT15M38S"><code>15:38</code></time> While a backpack remains on a player's back, a friend can reach in and retrieve items from behind. If a single button always allowed players to pull everything out on their own, the person standing behind them would lose a concrete way to help. The in-game guide hands another form of agency to teammates: only one person can read it at a time, requiring the reader to relay information to everyone else.

<time id="peak-1606" datetime="PT16M6S"><code>16:06</code></time> At the very beginning, the guide reminds players to help friends who fall behind. According to Kaman's observations, players proactively bring up this rule when someone climbs ahead. When one player holds the information and another holds the opportunity to act, a brief reminder can change the team's next move.

<time id="peak-1750" datetime="PT17M50S"><code>17:50</code></time> At a fork in the route, this division of labor can shift between teammates. One player may spot an easier climbing line first, while another remembers which mushrooms are poisonous, allowing the group to point out landmarks and negotiate a path forward.

<time id="peak-1831" datetime="PT18M31S"><code>18:31</code></time> Death shifts the division of labor once again. Ghosts keep the ability to speak with friends and gain a higher vantage point. Kaman emphasized what the remaining player can still contribute to the group. When reviewing cooperative levels, designers can ask a concrete question: in the minute following a player's death, does that player still have actionable information to pass along to teammates?

<span id="what-is-the-value-of-the-same-mountain-in-a-second-attempt" aria-hidden="true"></span>
## Fixed-Map Trade-Offs, Studio Readiness, and Workflow Shifts

<time id="peak-1853" datetime="PT18M53S"><code>18:53</code></time> According to Kaman, the team could not generate these mountain maps in real time on players' devices at the time, so they pre-baked 14 maps at once inside the Unity editor. At the time of the talk, the team still had to ship the next batch of maps every two weeks via patches.

<time id="peak-1907" datetime="PT19M7S"><code>19:07</code></time> For players, this setup meant they could retry the same mountain after failing earlier that day. Handholds discovered on a first attempt remained valid on the second, and other groups could recognize the exact difficult section being discussed. The trade-off was equally concrete: fixed maps gave route knowledge a single-day lifespan while committing the team to ongoing map creation and delivery.

Studio capabilities also need to be separated from the timeline itself.

<time id="peak-2321" datetime="PT23M21S"><code>23:21</code></time> Landfall had already built several prototypes of this kind and mastered the technology behind networked ragdolls.

<time id="peak-2524" datetime="PT25M24S"><code>25:24</code></time> Kaman acknowledged that updating the game after launch proved difficult as players continued reporting bugs.

<time id="peak-2615" datetime="PT26M15S"><code>26:15</code></time> By launch, both teams already had community and marketing experience and maintained quality testing. Before using this jam as a scheduling benchmark, teams should list which technologies can be reused directly, which problems remain unsolved, and who will handle post-launch updates.

<time datetime="PT28M19S"><code>28:19</code></time> Near the end of the talk, Kaman turned back to studio operations. He noted that the project made him reconsider his habit of being involved in every detail on a previous title. After returning to Seattle, the team rearranged their desks so colleagues could turn around and show their screens to one another. Lunch is provided on Wednesdays, team members can still work from home, and every other Friday is reserved for experiments unrelated to the main project. The earlier test around walls and the stamina bar made this autonomy workable: team members knew which ideas were worth trying and could easily find someone nearby for immediate feedback (this discussion runs until `29:37`).

<span id="ue-greybox-exercise-can-the-same-bag-help-two-people" aria-hidden="true"></span>
## UE Greybox Exercise: Can the Same Bag Help Two Players

This two-player experiment—including its values, recovery rules, and terrain—was designed by our editors for this archive. Work through the math on paper first, then rebuild the scenario in a two-player PIE greybox. Both players have a nominal stamina cap of 100 and have recovered up to their current available limits. Hunger occupies 14 of Player A's cap, injury takes 9, and carried items take 17, leaving 60 available. Player B starts with 78 available. Climbing directly to the upper platform costs 66 stamina without a break, and reaching the ledge with exactly zero stamina left counts as a success.

| Decisions made beneath the wall | Available | Available | Direct result |
| --- | ---: | ---: | --- |
| Each with its own back | 60 | 78 | A is 6 behind, B is 12 ahead |
| B stole A's luggage worth 12 units | 72 | 66 | Both can reach, with 6 and 0 respectively. |
| Maintain sharing, add another state of 3 for B | 72 | 63 | B is 3 points behind; the two need to discuss again. |

Beside the same greybox wall, add a detour split into two segments costing 30 and 36 stamina respectively, with an intermediate platform where stamina recovers up to each player's current available limit. Under the third condition in the table, Player B finishes the first segment with 33 stamina left, recovers to 63 on the intermediate ledge, and finishes the second segment with 27 remaining. Under those parameters, refusing to take the extra bag and taking the detour instead is an equally defensible decision.

When playtesting, run both interface variants from the same starting position: one where both players can see route stamina costs, and another where only the map holder can view those figures, rotating the presentation order across test groups. Track who first proposes transferring an item, who first suggests taking the detour, and whether the pair actually changes their route after information is relayed. Counting spoken lines alone risks misclassifying the operational friction of repeating numbers as genuine cooperation.

## Material Scope and Subtitles Index

Nick Kaman delivered this session solo, and the English captions cover everything from the opening remarks through the acknowledgments. Kaman referenced a pre-session Q&A that was not included in the public recording, and because several demonstrations only had brief spoken framing before and after playback, these notes reconstruct the design details from his spoken commentary. A separate GDC Side Quest session featuring Beth Elderkin and Sam Carlisle examined external development partnerships rather than a production Q&A for PEAK. [GDC Player](https://gdcvault.blazestreaming.com/?id=eb299ce786644681937fb41764f4635a) · [GDC Side Quest Original Program](https://www.gamedeveloper.com/production/gdc-side-quest-exploring-co-development-opportunities-with-sam-carlisle)

<details>
<summary>Verify the official English subtitles for 14 time markers.</summary>

The timestamp links in the table below jump back to the corresponding sentences in this article and can be copied to share. The right column opens the conference's official short subtitle files (VTT). To watch the footage, use the player at the top of the page.

| This article's location | Official Subtitle Segment (VTT) |
| --- | --- |
| [10:45](#peak-1045) | [Third day's stamina bar](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_107.vtt) |
| [11:12](#peak-1112) | [Day Seven Prototype](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_111.vtt) |
| [11:46](#peak-1146) | [Judgment basis for new ideas](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_117.vtt) |
| [13:20](#peak-1320) | [Day 28](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_133.vtt) |
| [14:16](#peak-1416) | [complete cycle](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_142.vtt) |
| [15:38](#peak-1538) | [Bag retrieval](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_156.vtt) |
| [16:06](#peak-1606) | [The first agreement of the guide](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_160.vtt) |
| [17:50](#peak-1750) | [Discussion route](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_178.vtt) |
| [18:31](#peak-1831) | [Ghost's Viewing Range and Voice](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_185.vtt) |
| [18:53](#peak-1853) | [Editor Pre-Baked](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_188.vtt) |
| [19:07](#peak-1907) | [Retries and the topic of the day](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_191.vtt) |
| [23:21](#peak-2321) | [Existing team experience](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_233.vtt) |
| [25:24](#peak-2524) | [maintenance cost](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_253.vtt) |
| [26:15](#peak-2615) | [Leftover QA tasks](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_262.vtt) |
</details>
