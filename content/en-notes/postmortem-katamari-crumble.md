---
title: "Why can Katamari’s ball keep growing but never crumble back to its starting size?"
subtitle: "Kogaki Keita recorded a gameplay that was abandoned during production. The diameter of the ball can be reduced, but the small objects absorbed may not be able to be retrieved individually."
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2004"
categories: ["industry", "design"]
sourceAuthors: ["Keita Takahashi"]
keywords: "Katamari Damacy by Keita Takahashi Object Lifecycle Scale Variation State Reversibility Level Design"
status: "开发成员复盘专题研读"
sources: [{"label": "Takahashi Keita · Originally published in December 2004, reissued in 2024. See Falling apart", "url": "https://www.gamedeveloper.com/design/postmortem-the-singular-design-of-namco-s-katamari-damacy-2004-"}]
---

## Two balls of the same diameter, each possibly containing a different world

If both balls are three meters in size, one gets rolled into a trash can and the other into a signboard. It's impossible to determine what happens after they collide with a wall based solely on their diameter. In the original postmortem of Katamari Damacy, Keita Takahashi proposed an intriguing idea: repeated collisions could cause the massive balls to break down and shrink back to very small sizes. The game retains a limited system for falling objects, but it doesn't go beyond large-scale shrinkage. [The original postmortem of "Falling apart"](https://www.gamedeveloper.com/design/postmortem-the-singular-design-of-namco-s-katamari-damacy-2004-)

## The moment of reducing burdens also determines how far one can go back

As the ball grows larger, the small objects enclosed within it become invisible. According to the author, the team will absorb these objects and clear the corresponding records to reduce processing burden. At this point, adding a "reduce diameter" button is not difficult; the challenge lies in determining which old objects should reappear and where they should be placed after becoming visible. This limitation falls precisely at the boundary between gameplay rules and state preservation. [Author's explanation of object absorption](https://www.gamedeveloper.com/design/postmortem-the-singular-design-of-namco-s-katamari-damacy-2004-)

## Decide how long your ball needs to stay on the table using six pieces of paper

Gather six cards with different objects on them. Each time two cards are involved in a collision, a group of cards is removed from the table, leaving only the total weight of the group. Two rules are proposed: "The object closest to the collision point will fall out" and "The collision can restore the object to its state three minutes ago." The first rule requires only the most recent records; the second requires the ability to trace earlier combinations and sequences. After testing these rules on paper, decide whether to save the history of objects in the program, keeping only a superficial layer, or adjusting the collision rules. The designs that achieve similar results may have very different requirements for storage and memory usage.
