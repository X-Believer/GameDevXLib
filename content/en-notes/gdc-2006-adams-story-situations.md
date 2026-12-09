---
title: "Balancing Authored Situations with Evolving Characters: A Close Reading of Ernest Adams’ Narrative Design Lecture"
subtitle: "Ernest Adams proposes authored situations that accept different characters and let the encounter change those characters in return."
year: "2006"
kind: "GDC 精读"
group: "GDC 2006"
categories: ["gdc","design"]
speakers: ["Ernest W. Adams"]
keywords: ["Ernest Adams", "interactive storytelling", "Façade", "King of Dragon Pass", "role-playing", "branching narrative"]
status: "全场作者讲稿精读"
sources: [{"label": "Ernest Adams's A New Vision for Interactive Stories", "url": "https://designersnotebook.com/Lectures/New_Vision/new_vision.htm"}, {"label": "University archive, Appendix O, printed pp. 146–162", "url": "https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=148"}, {"label": "GDC 2006 session", "url": "https://www.gdcvault.com/play/1013172/A-New-Vision-for-Interactive"}]
related: ["gdc-2010-social-context","gdc-2024-vincke-reactivity"]
---

Interactive narrative designers frequently face a structural dilemma: locking down a plot with rigid scripts sacrifices agency, while relying purely on systemic simulation often dilutes dramatic tension. In his March 24, 2006 GDC lecture transcript (later archived as Appendix O in a university repository, print pages 146–162, PDF pages 148–164; the author notes that the live talk involved improvisation and the transcript serves as an approximate reconstruction), Ernest Adams moves from revisiting story structures to proposing a hybrid model that pairs authored situations with dynamically changing characters. [Author's manuscript](https://designersnotebook.com/Lectures/New_Vision/new_vision.htm) · [University archive](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=148) · [GDC session](https://www.gdcvault.com/play/1013172/A-New-Vision-for-Interactive)

<span id="tell-the-player-whose-part-they-are-playing" aria-hidden="true"></span>

## Free Input, Social Boundaries, and the Limits of Pure Simulation

Free-text input can easily create the illusion that any whimsical player input can be woven into an equally believable drama. In Façade, allowing players to speak via natural language enables expressive interaction, yet it should never be treated as a promise that every wild tangent will yield a coherent dramatic payoff. Meaningful roleplay relies on a shared understanding of the situation and its social boundaries. When invited over as a guest, for instance, silence, intrusive questioning, or an abrupt change of subject carry vastly different dramatic weights depending on the participants' roles and relationship dynamics. [Manuscript, pp. 152–155](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=154)

Traditional pre-written branching keeps critical causality orderly, yet it tends to bind unrelated scenes together, creating severe combinatorial overhead as a story expands. Conversely, abandoning authored structure in favor of pure character-reaction simulation may produce plausible day-to-day chatter without ever advancing a central dramatic question. Consider a hypothetical scenario: if the envoy who knows the neighbors well is unavailable, how do the negotiations proceed? Under a purely pre-scripted approach, accounting for that single absence forces designers to duplicate future scenes across multiple branches.

<span id="let-people-enter-situations-and-situations-change-people" aria-hidden="true"></span>

## Councils, Envoys, and Dynamic Dramatic Assembly

To resolve this tension, Adams examines King of Dragon Pass. In the game, a clan is governed by a council whose dialogue and advice shift organically based on which members are present. Councilors can also be dispatched as envoys to neighboring clans; their experiences on these missions alter the characters themselves, ensuring that subsequent encounters carry the relational baggage of previous meetings. [The speaker's written account](https://designersnotebook.com/Lectures/New_Vision/new_vision.htm)

The resulting hybrid design divides labor cleanly between author and system: the playwright defines the core situation and the dramatic problem at hand, while the system assembles the scene using eligible characters and their existing relationship states. In practice, if a narrative beat merely requires someone to deliver a message, the system should allow interchangeable envoys without duplicating the scene. Only when a subsequent act genuinely hinges on who wrote the letter should the system record and track that specific identity. [Manuscript, pp. 156–160](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=158)

<span id="make-the-second-meeting-different-on-paper" aria-hidden="true"></span>

## A Paper Exercise: Distinguishing Functional Characters from Interchangeable Avatars

To test this balance between authored situations and variable characters, we can walk through an unrun tabletop exercise (note: this is an analytical exercise devised here rather than a method from the lecture or an actual level from any existing game):

Setup and Roster: Create a single Event Card in which two villages negotiate sharing timber to build a bridge. The player’s village has two candidates: Character A knows the neighboring village well, while Character B understands timber transport logistics.

Round One: Dispatch one envoy with instructions to clarify one key condition first, leaving a second condition open for later negotiation.

State Update: After the first round, leave the Event Card untouched and update only one Character Card—recording whether the dispatched envoy actually fulfilled the promise they made to the neighbors.

Round Two: Run the exact same bridge-building Event Card again, focusing on whether the neighboring village is willing to deliver the timber upfront. Notice the distinct roles: fulfilling the promise rests with the envoy, whereas the choice to risk an upfront delivery rests with the neighbors.

Running these two rounds reveals two common design pitfalls. First, if swapping the names of Character A and Character B leaves all available choices, outcomes, and future attitudes completely unchanged, the characters are functioning merely as cosmetic avatars and need traits that materially alter the negotiation. Second, if changing the envoy feels as though it requires rewriting the entire scene from scratch, the designer should examine which baseline constraints belong directly on the shared Event Card rather than inside character-specific branches.
