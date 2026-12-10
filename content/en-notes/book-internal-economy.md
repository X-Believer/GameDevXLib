---
title: "The Ledger Illusion: Cash, Production Capacity, and Catch-Up Subsidies in Game Economies"
subtitle: "Track two teams’ cash and production across turns to see who actually benefits from a catch-up payment."
kind: "章节研读"
group: "Game Mechanics · Internal Economy"
categories: ["books", "design"]
sourceAuthors: ["Ernest Adams", "Joris Dormans"]
keywords: "internal economy resources production investment feedback catch-up mechanism"
status: "出版社样章对读"
sources: [{"label":"Publisher’s sample · Game Mechanics: Advanced Game Design","url":"https://ptgmedia.pearsoncmg.com/images/9780321820273/samplepages/0321820274.pdf"}]
---

When designing games with resource accumulation mechanics, a common pitfall for beginners is equating a player’s current currency balance directly with their strategic lead. When we introduce catch-up mechanics to close the gap for trailing players, this illusion often backfires, funneling subsidies straight into the pockets of the actual leader. To see why this happens, we need to look beyond raw currency numbers and trace the complete path of resources through the system.

<span id="follow-a-coin-through-to-the-next-rounds-income" aria-hidden="true"></span>

## The Resource Loop: From Consumption to Reinvestment

In the publicly available sample chapter "Internal Economy" from Game Mechanics: Advanced Game Design by Ernest Adams and Joris Dormans, the authors break down the fundamental operations of a game economy into four core elements: Sources, Drains, Converters, and Traders. [Publisher’s sample](https://ptgmedia.pearsoncmg.com/images/9780321820273/samplepages/0321820274.pdf)

To understand whether an economy will spiral out of control, looking at isolated numbers is not enough. You must trace the flow of resources along their entire path to see if they loop back to the starting point.

Pure Consumption: A player spends gold on a purely cosmetic item. The gold leaves the player's pocket and enters a system "drain." The resource flow ends right there, having zero impact on future economic output.

Productive Conversion: A player spends gold on gathering tools or production equipment. On the surface, the gold is spent just the same, but functionally, it has been "converted" into a new "source" of future income.

When the output of one turn can be reinvested to expand the output scale of the next turn, a Positive Feedback Loop is formed within the system. Along this path, short-term "poverty" is often just a disguise for asset conversion—the true advantage has already shifted to production capacity.

<span id="a-two-team-ledger" aria-hidden="true"></span>

## A Hypothetical Tabletop Ledger: Cash Lead vs. Capacity Lead

To observe this mismatch concretely, let’s set up a minimalist hypothetical board game model: two teams, Team A and Team B, compete for orders, accumulate gold through production, and spend gold on machines to boost efficiency.

Base Rules:

Starting Cash: Team A starts with 10 gold; Team B starts with 8 gold.

Base Income: During each round's resolution, each team receives a fixed base income of 2 gold.

Machine Rules: A machine costs 10 gold. Once purchased, starting from the next round's resolution, its owner generates an extra 2 gold per round.

Let’s track the ledger across the first two phases:

Round 0 (Initial Setup): Holding 10 cash, Team A spends its entire budget to buy 1 machine. Team A now has 0 cash and 1 machine. Team B has 8 cash, cannot afford a machine, and holds steady.

Round 1 (Post-Resolution):

Team A: Receives 2 base income plus 2 extra output from its machine, bringing its cash to 4 gold (alongside 1 machine).

Team B: Receives only 2 base income, bringing its cash to 10 gold (with 0 machines).

If we pause the game right after Round 1 and judge the board strictly by "cash on hand," Team B looks much wealthier with 10 gold compared to Team A's 4 gold. However, their underlying positions have already inverted: Team A has established a steady capacity of 4 gold per round, while Team B’s capacity remains stuck at 2 gold per round.

Still, Round 1 is not the end of the game. Team B now holds 10 gold and stands at the exact same threshold to buy a machine. Whether Team B chooses to invest now, delays the purchase, or buys before versus after a round's resolution will drastically reshape the upcoming financial curves. We cannot assume Team B will never buy a machine, nor can we calculate an inevitable winner at this stage, as dynamic decisions are still in play.

<span id="who-receives-a-catch-up-payment" aria-hidden="true"></span>

## Testing a Catch-Up Subsidy: Giving the Trailing Team 1 Extra Gold

Suppose the designer feels the opening gap needs smoothing out. Without changing starting resources, machine prices, or resolution order, they test a new catch-up rule: After evaluating the board each round, the team deemed "trailing" receives 1 extra gold subsidy during the next resolution.

Before running a continuous four-round paper simulation with this rule, the design document must first define a critical term: what does "trailing" mean?

Different metrics will send the ledger in completely different directions:

Measured by Cash: Directly comparing current liquid gold on hand.

Measured by Capacity: Comparing total fixed output per round (base income + machine output).

Measured by Total Assets: Combining cash and fixed assets (which requires defining how a machine is valued—for instance, at its full purchase price of 10 gold, or at a depreciated value).

Since we have not yet run actual four-round playtests, we must not fabricate test data. However, just looking at the snapshot after Round 1 exposes a dangerous flaw: if the rule uses the most intuitive metric—"measured by cash"—then Team A, holding only 4 gold at the end of Round 1, will be flagged by the system as the "trailing team."

Consequently, Team A—which already owns a machine and has doubled its production capacity—receives the 1-gold catch-up subsidy, accelerating its path toward a second machine. Meanwhile, Team B, which genuinely lacks production infrastructure, is treated as the "leader" and ignored simply because it is holding the 10 gold needed to buy its first machine.

## Separating the "Trigger Metric" from the "Balancing Goal"

This hypothetical ledger highlights two concepts frequently conflated in numerical design: the metric used to trigger a subsidy and the actual strategic disadvantage the designer wants to balance are rarely the same thing.

When designing catch-up mechanics, if your goal is to balance long-term "production capacity," setting "short-term cash reserves" as the trigger condition will push resources in the exact opposite direction. Before revising the rules and starting multi-round playtests, a designer should explicitly write down two separate statements: what specific advantage are we trying to equalize, and under our chosen metric, who will actually receive the subsidy?
