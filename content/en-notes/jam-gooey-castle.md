---
title: "Three-Player Co-Op in Gooey Castle: Why Let Only One Person Act at a Time?"
subtitle: Treat control as a shared resource and the content of a handoff becomes visible.
kind: Jam 作品分析
group: GMTK 2019
categories:
- jams
- design
year: '2019'
sourceAuthors:
- Gooey Castle 开发团队
keywords: local co-op, turn-taking, communication, parallel tasks
status: 榜单与作者说明对读
sources:
- label: Gooey Castle · creator’s game page
  url: https://lukeinallcaps.itch.io/gooey-castle
- label: GMTK 2019 · official category results
  url: https://itch.io/jam/gmtk-2019/results
---

<span id="three-people-have-work-to-do-one-can-act" aria-hidden="true"></span>

## When One Player Holds the Controls, What Are the Other Two Doing?

In *Gooey Castle*—an Unreal Engine 4 title that ranked first in Overall in 2019 [Category results](https://itch.io/jam/gmtk-2019/results)—the castle walls need defending, fires have to be put out, and collected loot must be converted into repair material. Three players share the same room, yet only one person can operate the controls at any given moment.

While the active player focuses on gathering supplies, the other two can watch the walls and track emerging hazards, ready to call out which trouble needs attention the instant control changes hands. [Creators’ game page](https://lukeinallcaps.itch.io/gooey-castle) Restricting direct input to a single player shifts the non-active teammates from executing inputs to scanning the battlefield and directing the next move.

<span id="which-sentence-makes-a-useful-handoff" aria-hidden="true"></span>

## Which Handoff Line Actually Moves the Team Forward?

Imagine the active player is busy collecting materials while a teammate watching the screen spots a fire breaking out. Saying “My turn” merely requests control, whereas saying “We have enough for repairs and the right side is burning” communicates both the completed task and the reason to switch right now.

Whether teammates can make that kind of call depends on how much the shared screen reveals. If the UI does not clearly show stock levels to the two players waiting their turn, they are forced to keep interrupting the active player to ask where things stand. Clear shared-screen state determines how much non-active players can contribute instead of feeling sidelined.

<span id="is-waiting-part-of-the-cooperation" aria-hidden="true"></span>

## How to Test Whether Waiting Is Real Cooperation or Just Queuing

To verify whether waiting works as part of the cooperation, we propose logging handoffs in a three-player prototype: record the final remark spoken before each switch alongside the incoming player’s first action, then sort every handoff into three categories:

- **Continuing an agreed task**: The incoming player picks up a goal the team had already settled on.
- **Responding to a new event**: The incoming player immediately addresses a fresh threat spotted during the wait.
- **Looking for something to do after taking over**: The incoming player only starts scanning for a target once they have the controls.

If the third pattern dominates, try making task progress visible to everyone on screen and test whether handoffs become faster. Tracking these patterns helps distinguish teammates who are actively deciding while waiting from players who are simply queuing for a turn.
