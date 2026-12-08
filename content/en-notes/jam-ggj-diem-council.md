---
title: "Turning Meeting Facilitation into Gameplay: What Can the Chair Actually Control in Diem?"
subtitle: An agenda, interruptions, breaks, and the ambition of a proposal make the outcome traceable to the way a citizens’ assembly is run.
kind: Jam 作品分析
group: GGJ × One World or None · Citizens, Assemble!
year: '2025'
categories:
- jams
- design
sourceAuthors:
- Polyvale Studios
- Aric McBay
- Leslie McBay
- Winnie Liu
keywords: Diem, facilitation, group decisions, Ink, narrative systems, agenda
status: 作者材料与评选记录对读
sources:
- label: Team’s rules and tools
  url: https://polyvale.itch.io/diem
- label: GGJ award announcement
  url: https://www.linkedin.com/posts/global-game-jam_announcing-the-winners-of-citizens-assemble-activity-7384206003900321792-Ajj1
- label: Organizers’ event account
  url: https://globalgamejam.org/news/announcing-winners-citizens-assemble-game-jam-level-democracy
---

<span id="where-does-a-proposal-get-stuck" aria-hidden="true"></span>

## Trading Off Time and Attention in the Assembly

Inside the assembly room, one owl citizen is deeply absorbed in speaking while another has yet to get a single word in. Sitting in the co-chair's seat, the player faces an immediate choice: let the current speaker continue, or step in right now? *Diem* gives players one in-game day to convene this group of citizens. Beyond deciding when to intervene during interruptions or off-topic tangents, the facilitator must select who attends, set the agenda, and keep track of participants' fatigue, mood, and need for breaks. Letting someone talk or cutting in both consume finite meeting time, turning everyday moderation into concrete resource management. [Creators’ rules](https://polyvale.itch.io/diem)

The creators set out overlapping goals for the session: building shared understanding, passing proposals, and leaving room to tackle more demanding ones. According to the project page, passing at least five proposals unlocks an end-of-meeting dance party complete with customizable moves. While this provides a clear short-term milestone, it also introduces an open question for playtesting: will players gravitate toward easy proposals just to hit that five-proposal threshold? The developers do not claim players inevitably optimize that way, leaving the behavior as an open hypothesis rather than a foregone conclusion. [Team’s rules](https://polyvale.itch.io/diem)

<span id="how-much-code-should-a-change-of-city-require" aria-hidden="true"></span>

## Separating Facilitation Mechanics from Local Issues

Although the *Diem* prototype focuses on climate action, the development team structured its underlying tools for portability. According to the team, dialogue is handled via Ink scripts, while relationships between citizen beliefs are mapped in a custom node tool built specifically for the project. Their goal was to allow the core assembly process to transfer to other regions and topics. Practically, this splits universal mechanics from localized data: a facilitation action like giving someone the floor can survive a change of setting intact, whereas the specific positions citizens hold and the arguments capable of persuading them belong to the local content layer. [Creators’ technical account](https://polyvale.itch.io/diem)

When building similar prototypes, developers can test this separation by swapping out a single issue and replaying the exact same pair of facilitation decisions. If every character still responds identically and in a fixed order after the topic changes, it is worth inspecting how much room the writing tools actually give to individual motives. Conversely, if outcomes vary across replays without anything in the dialogue explaining why, the script needs to surface changes in stance more clearly. Both diagnostic checks rely strictly on conversational cues observable to the player.

This archive analysis draws solely from the organizers' awards list and the developer page; we did not chair a live playthrough or inspect the source code of the belief editor. At the 2025 Citizens, Assemble! event—co-organized by GGJ and One World or None—*Diem* received both Best Overall and Best Aesthetics. [Event and judging context](https://globalgamejam.org/news/announcing-winners-citizens-assemble-game-jam-level-democracy) · [GGJ award announcement](https://www.linkedin.com/posts/global-game-jam_announcing-the-winners-of-citizens-assemble-activity-7384206003900321792-Ajj1) · [Team’s project page](https://polyvale.itch.io/diem)
