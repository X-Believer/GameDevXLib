---
title: "Is a sensible single-player rule still fair on a multiplayer server?"
subtitle: "Ernest Adams examines how the meaning of fairness changes between a solo adventure, a competitive match and a persistent community."
kind: "GDC 精读"
group: "GDC 2010"
year: "2010"
categories: ["gdc","design"]
keywords: ["Ernest Adams", "fairness", "single player", "multiplayer", "MMOG", "persistent worlds", "social design"]
speakers: ["Ernest Adams"]
status: "作者讲稿精读"
sources: [{"label": "University archive of the author's manuscript, Appendix T, PDF pp. 198–215", "url": "https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=198"}, {"label": "Author's session page", "url": "https://www.designersnotebook.com/Lectures/Single-Player/single-player.htm"}, {"label": "GDC Vault session and speaker", "url": "https://gdcvault.com/play/1012332/Single-Player-Multiplayer-MMOG-Design"}]
related: ["gdc-2010","gdc-2012-decisions","interview-super-mario-wonder"]
---

As a teenager, Ernest Adams drew a Lord of the Rings map on hex paper for a board game he was making with a friend. They could not agree on the rules. His friend wanted good to win in the end; Adams wanted the person playing the other side to have a fair chance through their decisions. They were promising different games: a heroic adventure and a contest worth playing from either seat. [Author's manuscript, p. 202](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=202)

**Reading scope.** Adams gave *Single-Player, Multiplayer, MMOG: Design Psychologies for Different Social Contexts* on March 13, 2010. This reading covers his full reconstruction in volume two, Appendix T, PDF pages 198–215 (printed pages 196–213). Adams notes that the onstage performance included improvisation. The references use PDF page numbers. [GDC session](https://gdcvault.com/play/1012332/Single-Player-Multiplayer-MMOG-Design) · [Appendix T](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=198)

## Judge solo failure from the moment before the input

Adams asks designers to imagine a specific player and consider how a decision will feel to them. In a solo adventure, the player who makes a mistake, suffers its consequences and gets to retry is usually the same person. Key information withheld, unforeseeable failure, or a sudden test of an unfamiliar skill can violate the game's promise. [Representative player, p. 200](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=200) · [PvE fairness, p. 203](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=203)

Stop a replay one second before the player steps on a collapsing platform. What could they infer from information already visible? If the answer is that they will know after falling, decide whether the level is testing memory or environmental reading. A short trial-and-error puzzle and an exploration sequence costing ten minutes attach different stakes to that decision.

## Competition needs rules both sides can accept

Adams's American football example shows that a contest can have just one human if the AI occupies the opponent's role. Starting opportunities matter, as does whether the rules can be upheld during play. Players also adopt house rules, such as a Free Parking reward in Monopoly. [Sports games and opponents, pp. 202–203](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=202) · [Starting conditions and house rules, pp. 204–205](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=204)

When a spawn feels unfair, swap the two players' starting positions, then hold positions fixed and change who plays each side. An overall win rate near one half can conceal novices repeatedly missing the opening route from the same side. Conversely, a high-risk shortcut both sides understand and can counter need not require geometrically symmetric terrain.

## In a persistent world, entering is already asymmetric

A discrete match has a recognizable start. A new arrival in a persistent world enters after others may have accumulated years of assets and relationships. Adams recalls asking for help while Second Life assets were still loading and receiving ridicule. This is a personal account, illustrating how ordinary social actions can change a newcomer's desire to stay even when movement and chat functions work correctly. [New arrival in an online world, pp. 205–206](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=205) · [Design responsibility, pp. 207–208](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=207)

Distinguish giving newcomers stronger tools from giving them an uninterrupted chance to learn one basic action. The latter depends on what other people may take away or interrupt. A numerical bonus alone cannot test it. Adams acknowledges limited experience with large online worlds and draws on observations assembled by Raph Koster; this part of the talk is an argument about social design, not a representative community survey. [Scope of the speaker's experience, p. 205](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=205)

## Who pays for someone else's reward?

In discussing free-to-play design, Adams comments on another speaker's 2009 virtual-goods talk and on metrics reported to him by developers. Those are cited materials. His own ethical criticism asks who bears the cost if a purchase buys a competitive advantage or gains appeal by publicly humiliating another player. Satisfaction measured only among buyers excludes those affected by the purchase. Read it as a historically situated position and examine a specific mechanic against it. [Quoted materials and metrics, pp. 209–211](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=209) · [Costs to others and conclusion, pp. 213–215](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=213)

## Test one bridge in three contexts

Build a Blueprint bridge that retracts three seconds after a switch is pressed, with a visible countdown. Fix bridge width, cues and movement speed. In single player, ask first-time players to predict when they can still cross and record what they saw before moving.

Next, run a short two-client match. Swap starting sides and switch order; review both perspectives. Who had access to the switch, and could the loser explain the outcome? Finally, keep the session running and let a new client join late while a veteran repeatedly operates the switch. Measure whether the newcomer can independently reach the tutorial exit, how long they wait, and whether an alternative route is visible.

This last round models shared state and late arrival rather than a long-running community. Poor countdown comprehension in solo play suggests a cue change. Persistent control by one starting side suggests layout. Only late arrivals being blocked indefinitely points to the extent of another player's power over their progress. A functional test that the bridge retracts cannot answer all three questions.
