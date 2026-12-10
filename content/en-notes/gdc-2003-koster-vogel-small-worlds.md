---
title: "A Broken Ship and a 125-Page Handout: Revisiting \"Small Worlds\" from 2003"
subtitle: "Use two small collaboration graphs to separate helping a newcomer meet someone new from helping old partners find one another again."
kind: "GDC 精读"
group: "GDC 2003"
year: "2003"
categories: ["gdc", "design"]
speakers: ["Raph Koster", "Rich Vogel"]
sourceAuthors: ["Raph Koster"]
keywords: ["Raph Koster", "Rich Vogel", "guilds", "weak ties", "clustering", "social networks", "Ultima Online", "EverQuest"]
status: "讲义精读"
related: ["gdc-2010-social-context", "gdc-2004-reynolds-borders", "gdc-2009-left-4-dead"]
sources: [{"label": "Raph Koster's expanded 125-page handout", "url": "https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf"}, {"label": "Koster on the expansion and his co-presenter", "url": "https://www.raphkoster.com/games/presentations/small-worlds-competitive-and-cooperative-structures-in-online-worlds/"}, {"label": "Koster's March 7, 2003 release announcement", "url": "https://www.raphkoster.com/2003/03/07/quick-update/"}, {"label": "GDC Vault session and audio", "url": "https://gdcvault.com/play/1022717/Small-Worlds-Competitive-and-Cooperative"}]
---

Imagine a scenario where a new player's ship is damaged and in urgent need of repair. This newcomer doesn't know any shipwrights personally, yet one of their regular squadmates recently teamed up with a shipwright outside their immediate circle to finish a quest. Can that squadmate naturally act as a bridge to pass along the call for help? This is a hypothetical scenario we constructed to explore how social topologies shape cooperation in online games. [Newcomers and bridging ties, p. 104](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104)

The impact of network structures on player collaboration is hardly a new topic in game design. Back at the Game Developers Conference in 2003 (GDC 2003), Raph Koster and Richard Vogel co-presented a talk titled Small Worlds: Competitive and Cooperative Structures in Online Worlds. To trace how early designers thought about social graphs, our site reviewed Koster's publicly available, 125-page expanded handout page by page. It is worth noting that the author announced on March 7, 2003, that this expanded text was supplemented with graph theory concepts, broader social discussions, and written design advice; therefore, the handout should not be read as a verbatim transcript of the live stage presentation. [Release announcement](https://www.raphkoster.com/2003/03/07/quick-update/) · [Scope of the expanded handout](https://www.raphkoster.com/games/presentations/small-worlds-competitive-and-cooperative-structures-in-online-worlds/) · [Conference audio](https://gdcvault.com/play/1022717/Small-Worlds-Competitive-and-Cooperative)

<span id="what-does-a-guilds-head-count-leave-out" aria-hidden="true"></span>

## Grounding the Historical Literature: The 150-Member Kink, the ~60 Guess, and Weak Ties

The footnote on page 30 changes how to read the Ultima Online chart. It samples the ten largest guilds on each server on December 23, 2002, using the official site's veteran-member count. Koster marks a bend near 150 and later suggests a size nearer 60 from the frequency plot. Smaller unranked guilds were excluded. The chart measures neither retention, responses to requests for help, nor enjoyment. It provides no stand-alone justification for a 60-member cap in a new game. [Sampling note, p. 30](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=30) · [Koster's interpretation, p. 32](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=32)

In its mechanics sections, the handout discussed the value of weak ties, pairing newcomers with suitable partners, designing for repeated encounters among casual acquaintances, and allowing multiple guild affiliations. Returning to our fictional ship-repair dilemma, game systems cannot afford to make naive assumptions: the mere fact that two players completed a single task together in the past neither proves a close bond nor guarantees that the intermediary is online and willing to assist at the exact moment a newcomer needs help. [Ties and clustering, pp. 14–19](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=14) · [Design suggestions, p. 104](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104) · [Multiple group affiliations, p. 117](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=117)

<span id="six-collaborations-two-very-different-networks" aria-hidden="true"></span>

## A Tabletop Graph Experiment: Cliques vs. a Continuous Ring

To isolate structural variables and observe how network topology alone governs information flow, our site ran a simplified pen-and-paper graph exercise. We modeled a micro-community of six players, A through F, where each player has completed tasks with exactly two partners, forming six undirected edges in total. Under our baseline rules, only bilateral partners who have previously completed a task together can relay requests, ignoring communication delays and refusal rates for simplicity.

We compared two distinct topologies. The first consists of two isolated triangles: A, B, and C form one closed triad (AB, BC, CA), while D, E, and F form another (DE, EF, FD). The second is a continuous six-person ring (AB, BC, CD, DE, EF, FA). In terms of reachability—including direct partners—only 6 out of 15 possible pairs can reach one another in the two-triangle setup, whereas the ring achieves full connectivity across all 15 pairs (15/15). Conversely, if we measure local clustering—whether a player's two neighbors have also collaborated with each other—the score is 6 out of 6 individuals in the triangles, compared to 0 out of 6 in the ring. Interestingly, calculating the average shortest path strictly among reachable pairs yields 1.0 step for the triangles versus 1.8 steps for the ring (comprising 6 one-step pairs, 6 two-step pairs, and 3 three-step pairs). This exercise highlights a critical analytical blind spot: looking solely at average path length hides the 9 completely disconnected pairs in the split triangles, while looking solely at global reachability overlooks the lack of mutual acquaintances in the ring. [Clustering, pp. 17–19](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=17)

<picture>
  <source media="(max-width: 560px)" srcset="../../labs/six-partners-narrow.webp" width="470" height="722">
  <img src="../../labs/six-partners-wide.webp" width="954" height="354" loading="lazy" decoding="async" alt="Six players, two partners each. Two separate triangles leave A unable to reach E. On a six-player ring, A can reach E through F.">
</picture>

| Measure | Two separate teams | One ring |
| --- | --- | --- |
| Six collaboration edges | AB, BC, CA / DE, EF, FD | AB, BC, CD, DE, EF, FA |
| Direct partners per player | 2 | 2 |
| Reachable pairs, including direct partners | 6 of 15 | 15 of 15 |
| Players whose two partners also collaborated | 6 of 6 | 0 of 6 |
| Mean shortest path among reachable pairs only | 1 | 1.8 |

Testing structural resilience makes the contrast even sharper. Suppose we bridge the two triangles by adding a single connection between C and D. While the network temporarily connects, removing node C—simulating a player logging off or declining to relay—leaves only 4 out of 10 remaining pairs able to reach each other. By contrast, removing node C from the ring leaves a continuous chain of B–A–F–E–D, preserving 10 out of 10 reachability among the remaining five players.

<span id="a-recommendation-changes-next-weeks-graph" aria-hidden="true"></span>

## From Historical Precedents to a Product Proposal: Countering Preferential Attachment

Suppose the team responds by recommending whoever helped the most people this week. Existing connections can attract more connections. Koster examines a related cumulative advantage between persistent factions and argues for recognizing different types of contribution. If every repair adds to the same ranking that orders tomorrow's helpers, the same expert repeatedly benefits. An alternative to test is filtering by current availability, rotating comparable candidates, and measuring whether new partners receive a second invitation. The interface is an archive hypothesis. [Accumulating connections, p. 79](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=79) · [Shifting factions, p. 100](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=100) · [Recognizing different contributions, p. 110](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=110)



## Give a chance meeting a second occasion

Regarding how game mechanics can foster repeated cross-group encounters, the handout cited EverQuest as an example: multiple guilds competing for planar raid resources self-organized a system of scheduling and priority rotations, turning potential friction into structured, recurring interaction. Inspired by this dynamic, our site drafted a one-week product experiment proposal to test organic assistance and weak-tie formation. While keeping existing social and party-finder entry points intact, the prototype introduces a mutual opt-in prompt at the end of cargo-delivery missions: only when both players voluntarily select "Partner Again" does the system unlock a direct re-invite option for future sessions. [Repeated encounters in EverQuest, pp. 66–68](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=66) · [Persistent identities, p. 114](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=114)

During this one-week test, teams should track three primary metrics: the proportion of help-seeking newcomers who receive a response, the share of those responses originating outside the newcomer's original squad, and the rate at which newly formed pairs proactively team up again the following week. For accurate data telemetry, analysts must log "requests that went unanswered" separately from "instances where no eligible players were available online," avoiding selection bias in average wait-time calculations. Teams should also inspect whether cross-squad assistance is broadly distributed across the player base or heavily reliant on a single hyper-active hub player. Both the ship-repair thought experiment and this one-week test framework represent untested product proposals intended to give designers concrete, measurable ways to iterate on social systems. [Newcomers making outside contacts, p. 104](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104)
