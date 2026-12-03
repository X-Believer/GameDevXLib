---
title: "Six players each know two people. Why can’t a call for help reach half the server?"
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

A newcomer's boat needs repairs. Neither teammate knows how, but one of them delivered cargo with a shipwright yesterday. A way to find yesterday's partner again could turn that brief encounter into help for three people. A long friends list made up of the same crew would do little. This imagined problem asks what a game can do for players who need both familiar partners and a way beyond their immediate circle. [Newcomers and bridging ties, p. 104](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104)

**Reading scope.** GDC credits *Small Worlds: Competitive and Cooperative Structures in Online Worlds* to Raph Koster and Richard Vogel, whom Koster calls Rich Vogel. This reading covers all 125 pages of Koster's expanded handout. Its first page credits Koster. His March 7, 2003 announcement and session notes explain the added graph theory, social-network discussion and written design suggestions. The PDF page numbers below locate the published argument. They cannot reconstruct which presenter said each line onstage. [Release announcement](https://www.raphkoster.com/2003/03/07/quick-update/) · [Scope of the expanded handout](https://www.raphkoster.com/games/presentations/small-worlds-competitive-and-cooperative-structures-in-online-worlds/) · [Conference audio](https://gdcvault.com/play/1022717/Small-Worlds-Competitive-and-Cooperative)

## What does a guild's head count leave out?

The footnote on page 30 changes how to read the Ultima Online chart. It samples the ten largest guilds on each server on December 23, 2002, using the official site's veteran-member count. Koster marks a bend near 150 and later suggests a size nearer 60 from the frequency plot. Smaller unranked guilds were excluded. The chart measures neither retention, responses to requests for help, nor enjoyment. It provides no stand-alone justification for a 60-member cap in a new game. [Sampling note, p. 30](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=30) · [Koster's interpretation, p. 32](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=32)

For the boat problem, ask whether existing acquaintances can carry a request to a group with different expertise. Koster distinguishes tightly connected local groups from ties that connect groups. He suggests newcomer pairing, multiple guild affiliations, and ways to reconnect after chance meetings. A joint activity record proves two players worked together. Closeness, availability and willingness to help need other evidence. [Ties and clustering, pp. 14–19](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=14) · [Design suggestions, p. 104](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104)

## Six collaborations, two very different networks

In this archive exercise, six players A–F each worked with two distinct partners last week. An undirected edge represents one pair. Assume each intermediary can and will forward a request. Exclude world chat, strangers and matchmaking.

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

There are 6 × 5 / 2 = 15 possible pairs. A triangle has three pairs, so the two teams contain six reachable pairs and leave nine disconnected. The ring has six pairs one edge apart, six two edges apart, and three three edges apart. Its mean distance is (6 × 1 + 6 × 2 + 3 × 3) / 15 = 1.8. Choosing the shorter mean alone rewards the two teams for excluding their hardest nine pairs. Counting only reach ignores the ring's lack of mutual partners. You can check clustering player by player: is A's pair of neighbors linked? [Clustering, pp. 17–19](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=17)

Add one cargo run linking C to D across the two triangles. All nine cross-team pairs become reachable. If C is absent, A and B still communicate, as do D, E and F. Only 1 + 3 = 4 of the ten remaining pairs are connected. Remove C from the ring instead and all ten pairs remain reachable along B–A–F–E–D. One cross-guild event can open a route while concentrating responsibility on one player.

## A recommendation changes next week's graph

Suppose the team responds by recommending whoever helped the most people this week. Existing connections can attract more connections. Koster examines a related cumulative advantage between persistent factions and argues for recognizing different types of contribution. If every repair adds to the same ranking that orders tomorrow's helpers, the same expert repeatedly benefits. An alternative to test is filtering by current availability, rotating comparable candidates, and measuring whether new partners receive a second invitation. The interface is an archive hypothesis. [Accumulating connections, p. 79](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=79) · [Shifting factions, p. 100](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=100) · [Recognizing different contributions, p. 110](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=110)

## Give a chance meeting a second occasion

In Koster's EverQuest example, guilds competing for access to a planar raid resource developed their own scheduling and priority conventions. Repeated encounters give one group's next decision a relationship to the last encounter. A directory listing only guild leaders may schedule another raid while still leaving a newcomer unable to find yesterday's shipwright. [Repeated encounters in EverQuest, pp. 66–68](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=66) · [Persistent identities, p. 114](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=114)

For a one-week prototype, offer both cargo partners an optional invitation to work together again. If both opt in, let them invite each other to a later request. Measure how many newcomers receive a reply, how many replies come from beyond the original team, and how many former partners voluntarily team up again. Keep unanswered requests and requests with nobody available in the denominator. Then check whether all cross-team help depended on one person. Message volume alone will miss the difference. [Newcomers making outside contacts, p. 104](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104) · [Multiple group affiliations, p. 117](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=117)
