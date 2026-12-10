---
title: "Deconstructing Hand Values: Scoring Systems and Deckbuilding Design in Balatro"
subtitle: "Familiar poker hands make the first round legible. The Jokers in the shop soon alter which of those hands are valuable. A lowly pair can become the center of a build after a few rounds."
kind: "游戏鉴赏"
group: "TGA 提名档案"
categories: ["game-appreciation", "design"]
status: "机制与评论"
sourceAuthors: ["LocalThunk"]
year: "2024"
award:
  name: "Game of the Year"
  winner: false
keywords: "TGA 2024 Balatro Scoring leaves room to rewrite the deck"
sources:
  - label: "Nomination record · Gematsu · The Game Awards 2024 nominees"
    url: "https://www.gematsu.com/2024/11/the-game-awards-2024-nominees-announced"
  - label: "Reporting · Game Developer · LocalThunk on poker as onboarding"
    url: "https://www.gamedeveloper.com/business/localthunk-knew-balatro-needed-to-draw-players-in-with-poker"
  - label: "Review · PC Gamer · Balatro review"
    url: "https://www.pcgamer.com/balatro-review/"
---

[Nomination record](https://www.gematsu.com/2024/11/the-game-awards-2024-nominees-announced)

<span id="what-you-do-in-the-game" aria-hidden="true"></span>

## Gameplay Background

Developed by LocalThunk, Balatro earned a Game of the Year nomination at The Game Awards 2024 without taking home the top prize. At its structural core, the game strips away traditional poker head-to-head hand comparisons against opponents, reframing the central loop into a numerical challenge against escalating score thresholds. Starting with a standard deck of playing cards, players operate within strict limits on available hands and discards to play poker combinations and clear each round's target. Clearing a round awards currency, which is spent in the shop to acquire rule-altering Jokers, booster packs, and card enhancements.

<span id="scoring-leaves-room-to-rewrite-the-deck" aria-hidden="true"></span>

## Scoring and Deckbuilding

The scoring foundation of Balatro rests on a straightforward formula: Chips multiplied by Mult. Whenever you play a hand, the game first assigns a base amount of Chips and Mult according to the poker hand type, applies modifiers from scored cards and Jokers, and finally multiplies the two figures together to determine the hand's total score. While the base hand serves merely as the starting point of the calculation, it remains relevant even in the late game, though it no longer dictates your score ceiling on its own.

Because the sequence of certain additive and multiplicative effects directly alters the final product, you do not need to memorize a rigid breakdown of every trigger phase, nor should you oversimplify the entire process as strictly resolving from left to right. Instead, watching the scoring animations during play and dragging your Jokers into different positions offers a much clearer way to understand and optimize their interactions.

In practice, choosing which hand to pursue depends heavily on the immediate state of your deck rather than raw hand rankings. Suppose an early shop offers a Joker that grants extra Mult for playing a Pair, and your current deck can already assemble Pairs reliably; your first step is to estimate whether that added bonus will be enough to clear the next Blind's score threshold. If your deck does not yet have the support to consistently draw a Flush, forcing a chase for high-tier hands can easily burn through your limited discards. This does not mean a Flush is inherently inferior to a Pair—it simply means that in the resource-tight early rounds, leaning into what your deck can reliably produce is often the safer path.

Once you commit to a Pair-focused build, your decisions split into two distinct goals: improving hand consistency and scaling up the score once the hand is played. When modifying your deck, removing irrelevant cards shrinks the total deck size, whereas duplicating key ranks increases the card count while potentially raising the proportion of target cards you want to draw. Both tactics can support the right build, yet they operate differently—duplication should not be lumped together with deck thinning, nor does every copy automatically guarantee better odds for drawing a Pair.

Meanwhile, buying new scoring pieces and rearranging Joker placement directly boost your post-play payout. Keep in mind that Boss Blinds can restrict specific plays or hand types, meaning any theoretical high-scoring setup still has to be reliably assembled within your remaining hands and discards to truly count.

<figure class="appreciation-diagram">
  <img src="../../labs/game-appreciation/tga-2024-balatro-en.webp" width="960" height="336" loading="lazy" decoding="async" alt="Make a hand → Rewrite the score → Retune the deck">
  <figcaption>Original diagram by GameDevXLib</figcaption>
</figure>

<p><a class="game-gallery" href="https://www.playbalatro.com/press-kit">View full-size game screenshots · Playstack · Balatro Press Kit ↗</a></p>

<span id="use-a-familiar-entry-point-and-a-flexible-payoff" aria-hidden="true"></span>

## Feedback and Trade-offs

To keep these dynamically shifting equations legible, Balatro paces its scoring resolution step by step, individually animating Chip additions, Mult escalations, and sequential Joker triggers. This transparency lets players pinpoint exactly which components are driving their score spikes. Returning to the shop with limited funds and restricted Joker slots, players can use those concrete observations to make informed trade-offs about which cards to keep and which to replace.

From a systems design perspective, leveraging familiar poker terminology drastically lowers the initial onboarding friction, while long-term depth emerges as players actively rewrite the scoring rules. Without an interface capable of tracing where numerical spikes originate, player learning easily degrades into mechanically copying solved builds. Conversely, when a run's failure can be clearly diagnosed through step-by-step scoring feedback, that defeat leaves behind a concrete hypothesis to test in the very next attempt.

<span id="reporting-and-critical-reception" aria-hidden="true"></span>

## Media Coverage and Commentary

External coverage of Balatro offers distinct angles on how these mechanics come together. In a write-up relaying conversations with creator LocalThunk, Game Developer noted that the climbing card game Big Two served as a key inspiration, while familiar poker vocabulary acted as an accessible onboarding hook. [Reporting · Game Developer · LocalThunk on poker as onboarding](https://www.gamedeveloper.com/business/localthunk-knew-balatro-needed-to-draw-players-in-with-poker) Meanwhile, PC Gamer's review walked through a player's very first discards and initial shop visit, illustrating the exact moment players begin unlearning traditional poker hand hierarchies. [Review · PC Gamer · Balatro review](https://www.pcgamer.com/balatro-review/) The observations above regarding step-by-step scoring feedback, build consistency, and diagnosable failure reflect our own mechanical analysis of the game's systems.
