---
title: "How does a stamina bar make two PEAK players decide on a route together?"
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

Imagine you are standing under a rock face, and you can still climb a short distance. If your friend has enough stamina, he can go ahead or take something from your back to help you reach a next landing spot. Both actions are in accordance with the rules. How can we make him aware of the second option and still encourage him to stay? Nick Kaman from Aggro Crab discussed at the GDC 2026 Indie Development Session how the team at PEAK gradually created this situation. This article is based on the complete English subtitles from the official player.

**[Play the official GDC live recording (30:10)](https://gdcvault.blazestreaming.com/?id=eb299ce786644681937fb41764f4635a)**　[Viewing Sessions and Speakers](https://www.gdcvault.com/play/1035941/Putting-the-Friends-in-Friendslop)

When reviewing a certain section, select the minutes and seconds marked in the text on the player's progress bar. To share a note from this section, copy the link to "Location in This Article" from the subtitles index at the end of the article.

## The decision made on the third day also posed a test challenge for developers.

On the second day, the team had a character capable of climbing over walls.<time id="peak-1045" datetime="PT10M45S"><code>10:45</code></time> On the third day, they allowed hunger, injuries, and the weight of carrying items to occupy the same physical capacity. The more space was occupied, the shorter the portion of strength available for climbing. As a result, whether an item could be left on the back or not affected whether they could complete climbing this section of wall. The teammates who took things away from you also had to bear the weight of those items. This set of rules placed the decision-making about inventory on the terrain that both players must traverse.

<time id="peak-1112" datetime="PT11M12S"><code>11:12</code></time> By the seventh day, prototypes for networking, dolls, and ropes were ready for testing. Kaman recalled that there were still significant issues with the ropes, but everyone could already determine whether a new idea was worth pursuing.<time id="peak-1146" datetime="PT11M46S"><code>11:46</code></time> What will players be searching for or avoiding on the walls? Will it add or remove states that occupy the stamina bar? These two questions allow members to experiment with their own implementations.<time id="peak-1320" datetime="PT13M20S"><code>13:20</code></time> On day 28, the core experience has reached the volcanic area. Menus, interfaces, gameplay mechanics, and badges will still be completed in the following months.<time id="peak-1416" datetime="PT14M16S"><code>14:16</code></time> The speaker considers the total period from initial discussion to release as four and a half months.

## Whoever touches the item, can read the information.

<time id="peak-1538" datetime="PT15M38S"><code>15:38</code></time> When the backpack is still on the person, it is possible to ask a friend to retrieve items from behind. However, if the same button can always remove everything by itself, then the person standing behind you has nothing to help with. The guide also gives another level of initiative to the teammate. At that point, only one person can read, and the reader must relay the information to the others.<time id="peak-1606" datetime="PT16M6S"><code>16:06</code></time> At the beginning of the guide, players are reminded to help their friends who are behind. According to Kaman's observations, players will take the initiative to uphold this agreement when someone is ahead. When one person has information and another has the opportunity to act, a reminder can change the next step.

<time id="peak-1750" datetime="PT17M50S"><code>17:50</code></time> At the fork in the road, this division of labor can be shared among different people. Some may see a better path to climb, while others remember which mushrooms are poisonous. The team members can then indicate locations and discuss strategies for moving forward.<time id="peak-1831" datetime="PT18M31S"><code>18:31</code></time> Death will once again change the division of labor. Ghosts retain the ability to communicate with friends and gain a higher vantage point. What this player who remains in the team can offer is what the speaker emphasizes. When reviewing cooperative situations, it's possible to ask specifically whether there are any other players who can act upon the information available within the next minute after the death of the player.

## What is the value of the same mountain in a second attempt?

<time id="peak-1853" datetime="PT18M53S"><code>18:53</code></time> According to Kaman, the team was unable to generate these maps in real time on the players' devices at the time. Therefore, they pre-baked 14 maps at once in the Unity editor. By the time of the presentation, new maps still had to be delivered every two weeks via patches.<time id="peak-1907" datetime="PT19M7S"><code>19:07</code></time> For players, this means that they can retry the same mountain on a different day if they fail. The landing point from the first attempt is still useful for the second attempt, and other teams can recognize the difficult path that everyone is discussing. The cost here is quite specific. The fixed map allows for a day's worth of experience, as well as enabling teams to take on the responsibility of continuously creating and delivering maps.

It is also important to distinguish team capabilities.<time id="peak-2321" datetime="PT23M21S"><code>23:21</code></time> Landfall has already developed several prototypes of this type, mastering the technology related to networked dolls.<time id="peak-2524" datetime="PT25M24S"><code>25:24</code></time> Kaman admitted that it is difficult to update the game after its launch, as players continue to report bugs.<time id="peak-2615" datetime="PT26M15S"><code>26:15</code></time> At the time of launch, both teams already had community and marketing experience, and they also maintained quality testing. Before scheduling this jam session, it's best to list the technologies that can be directly reused, the issues that still need to be resolved, and who will be responsible for updates after the product is launched.

<time datetime="PT28M19S"><code>28:19</code></time> At the end of the speech, the discussion returned to the studio. Kaman said that this experience had made him reconsider his approach of being involved in everything on a previous project. After returning to Seattle, the team rearranged their desks so that colleagues could turn around and show screens to others at a glance. Lunch is provided on Wednesday, and members can still choose to work from home. One Friday each two weeks is set aside for activities unrelated to the main project. The previous test involving walls and physical barriers provided the basis for this division of labor. Members know which ideas are worth trying and can easily find people who can provide immediate feedback. `29:37`. )

## UE Greybox Exercise: Can the Same Bag Help Two People

This two-player experiment, including its values, recovery rules and terrain, was designed for this archive. Work it out on paper first, then reproduce it in a two-player PIE greybox. Both players have a nominal stamina cap of 100 and have recovered as much stamina as their current conditions allow. Hunger takes up 14 of A's cap, injury takes 9 and carried items take 17, leaving 60 available. B initially has 78 available. Reaching the upper platform directly costs 66 without a break. Reaching zero exactly at the top counts as success.

| Decisions made beneath the wall | Available | Available | Direct result |
| --- | ---: | ---: | --- |
| Each with its own back | 60 | 78 | A is 6 behind, B is 12 ahead |
| B stole A's luggage worth 12 units | 72 | 66 | Both can reach, with 6 and 0 respectively. |
| Maintain sharing, add another state of 3 for B | 72 | 63 | B is 3 points behind; the two need to discuss again. |

Next to the same greybox, a detour is set up, with two sections costing 30 and 36 respectively. The intermediate platform can be restored to its current maximum availability. Under the third set of conditions, B has 33 left for the first section, and after restoring to 63, they have 27 left for the second section. Therefore, refusing to take on the luggage or choosing the detour is also a reasonable option. During testing, both interfaces were used from the same initial position. In one version, both participants could see the route consumption, while in another version, only the person holding the map was able to see it. Different groups rotated the order in which these two interfaces were presented. Records were kept of who proposed the change first, who made the decision to take the detour, and whether the route was actually changed after the decision was made. Only the number of times a decision was made was counted, and any repeated actions were considered as part of cooperation.

**Material Scope.** This session was presented by Nick Kaman alone, with English subtitles covering the opening to the acknowledgment section. The speaker mentioned a pre-performance Q&A session, which was not included in the public recording. Some demonstrations only had accompanying explanations before and after the audio. This note is based on the speaker's oral descriptions of the designs. Another GDC Side Quest session featured an interview with Beth Elderkin and Sam Carlisle discussing external development collaboration, not a production Q&A session for PEAK. [GDC Player](https://gdcvault.blazestreaming.com/?id=eb299ce786644681937fb41764f4635a) · [GDC Side Quest Original Program](https://www.gamedeveloper.com/production/gdc-side-quest-exploring-co-development-opportunities-with-sam-carlisle)

<details>
<summary>Verify the official English subtitles for 14 time markers.</summary>

The time link in the table below refers to the corresponding sentence in this article. You can copy and share the link. In the right column, you can access the short subtitles file (VTT) provided by the conference official website. To watch the video, please use the player at the beginning of the text.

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
