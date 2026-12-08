---
title: "How Randomancer Splits a Single Die Roll into Two Tactical Decisions"
subtitle: The 2022 Overall leader uses five defense lanes to give players choices both before and after the random result.
kind: Jam 作品分析
group: GMTK 2022
categories:
- jams
- design
sourceAuthors:
- Riuku
- Reaktori
- Woffelson
keywords: GMTK, dice, lane defense, input randomness, output randomness
status: 榜单与作者规则对读
sources:
- label: GMTK 2022 · category results
  url: https://itch.io/jam/gmtk-jam-2022/results
- label: Creators’ game page and rules
  url: https://riuku.itch.io/randomancer
---

<span id="throw-first-deploy-second" aria-hidden="true"></span>

## Decoupling the Throw from Lane Commitment

When enemies advance down five lanes, conventional randomness often traps players into passively accepting whatever outcome lands. In *Randomancer*, a single turn breaks that rigid sequence: you drag a die off the tray, throw it onto the field, and only after seeing the revealed unit do you plant it into one of the five lanes. The initial throw can strike enemies on impact, and the subsequent placement can land directly on top of a foe. This structure separates each roll into three distinct, observable outcomes: the immediate physical impact of the throw, the unit revealed by the die face, and the lane chosen for deployment. Even when a roll produces an unwanted unit, the second step leaves players with one crucial opportunity to adjust their defensive line. [Creators’ rules](https://riuku.itch.io/randomancer)

<span id="what-can-a-ranking-establish" aria-hidden="true"></span>

## Separating Rating Samples and Ranking Limits

When evaluating how well this mechanic works, it is tempting to point directly to the game's competition track record as proof. The 2022 event results record 66 ratings, placing the game first in Overall, second in Enjoyment, and eighth in Creativity, while the main game page separately hosts ratings from later visitors and subsequent builds. In any design post-mortem, those two rating pools must be kept distinct, and high rankings alone cannot isolate how many points came from any single mechanic. [Jam results](https://itch.io/jam/gmtk-jam-2022/results)

<span id="remove-one-decision-in-a-paper-test" aria-hidden="true"></span>

## Isolating Design Parameters with a Paper Subtraction Test

To isolate the value of post-roll positioning without touching underlying RNG probabilities, designers can run a minimal paper prototype test. Draw five lanes on a sheet of paper, place enemies in lanes one, three, and five, and run two rule variants using the exact same sequence of three die faces. In the first variant, reveal the unit before choosing its lane; in the second, force a lane commitment prior to rolling. Track how often seeing the rolled face triggers a desire to switch lanes in the first variant, alongside how many turns leave the player stuck waiting in the pre-committed variant. This side-by-side comparison cleanly separates altering random probabilities from giving players a reactive window to mitigate an outcome.
