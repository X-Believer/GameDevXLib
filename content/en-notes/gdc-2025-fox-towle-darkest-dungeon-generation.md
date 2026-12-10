---
title: "How Darkest Dungeon II Generates Varied Landscapes Along a Forward-Moving Stagecoach Route"
subtitle: "Marielle Fox and Colin Towle trace the road geometry, environment tiles, and balancing tool that gave artists control over generated landscapes."
year: "2025"
kind: "GDC 精读"
group: "GDC 2025"
categories: ["gdc","design"]
speakers: ["Marielle Fox","Colin Towle"]
keywords: ["Darkest Dungeon II","Red Hook Studios","procedural generation","tiles","map generation","artist tools","random seed"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · Session and speakers","url":"https://gdcvault.com/play/1035493/Evolving-Worlds-from-the-Crumbling"},{"label":"Official GDC video · YouTube transcript panel","url":"https://www.youtube.com/watch?v=9j3I3owY8a8"}]
related: ["gdc-2025","gdc-2016-eiserloh-camera-math"]
---

In Darkest Dungeon II, players steer a stagecoach through a ruined landscape and make decisions at forks in the road—one branch leads toward supplies, while the other genuinely stretches into the distance so players can see the path they gave up. To make both roads physically traversable and allow the same generator to build both open farmland and tight, building-lined city streets, Red Hook lead environment artist Marielle Fox and co-technical director Colin Towle broke down how these requirements reshaped their procedural pipeline at GDC 2025. This overview is based on the complete English transcript of the official GDC recording from 0:00 to 1:00:26, including the audience Q&A starting at 46:09, which can also be cross-checked via the transcript panel on the original YouTube video page. [GDC Vault session](https://gdcvault.com/play/1035493/Evolving-Worlds-from-the-Crumbling) · [06:17, requirements for roads and intersections](https://www.youtube.com/watch?v=9j3I3owY8a8&t=377s)

<span id="a-road-can-connect-and-still-be-miserable-to-drive" aria-hidden="true"></span>

## Balancing Road Connections and Camera Comfort

The earliest prototype stitched together large, handmade scenes, each bundling roads, interaction nodes, and scenery. Matching standard entrances and exits made the code straightforward, but an artist had to lay out and dress a huge chunk of a region at once, and returning players could soon recognize landmarks and deduce upcoming choices. Switching to smaller tiles opened up more combinations. The team first tried hexagons, which handled three-way forks easily, yet city buildings needed to sit perpendicular to the road and crowd tightly together; rotating tiles in 60-degree increments skewed the buildings and stretched edge gaps, leaving streets that should have felt cramped looking loose. [08:49, the large-scene prototype](https://www.youtube.com/watch?v=9j3I3owY8a8&t=529s) · [16:45, what hexes did to city streets](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1005s)

Moving to a square grid aligned the buildings cleanly, but introduced a severe camera problem: whenever the coach hit a 90-degree turn, the camera swung abruptly toward the new direction and rushed to recenter, often right before the next bend. Spreading turns across larger tiles left the same jarring motion across consecutive corners. The team ultimately capped road turns at 45 degrees, accepting the extra engineering work of handling diagonal connections on a square grid in exchange for a steady forward view. To verify tile coverage, routine internal playtests generated fresh regions on every run and failed immediately if a needed tile was missing, logging enough state for engineers to reproduce and fill the gap. Through this process, they arrived at ten base road shapes that, combined with rotation and mirroring, covered all required connections. [19:10, driving the square-grid prototype](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1150s) · [21:15, capping the turn angle](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1275s) · [24:39, catching missing tiles](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1479s) · [25:49, the ten base shapes](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1549s)

<span id="lay-the-route-first-then-decide-what-the-player-can-see" aria-hidden="true"></span>

## Laying the Traversable Spine Before Composing Roadside Depth

Once road geometry was settled, the generator worked in layers: it first placed interaction nodes and connected them using road tiles carrying bounds and connection data. High-resolution decor pieces then filled the immediate roadside, while lower-detail background elements—sometimes just a simple plane with an alpha texture—covered the remaining distance. While showing the Valley region, Fox noted that individual decor pieces can span up to six by six grid cells; overlapping props of varying sizes in the camera's view naturally conceals the underlying square grid. Separating traversability from environmental composition allows the Valley to build dense vertical layering while letting farmland stay intentionally open, all on top of the exact same road rules. [28:14, road, decor, and background tiles](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1694s) · [30:23, the Valley demonstration](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1823s)

<span id="replace-an-opaque-weight-with-a-visible-result" aria-hidden="true"></span>

## Turning Opaque Weights into Visible Outcomes and Segment Rules

Even with modular decor in place, raw placement weights proved difficult to read in isolation: Fox knew that setting a weight to nine increased a tile's priority, but could not tell from the number alone whether an asset would appear every few seconds or once across an entire run. To solve this, the team built a balancing tool that displayed a region's tiles and weights on a single page, generated a test map on demand, and reported how often each tile actually spawned, letting artists tweak values and compare outputs immediately. During the Q&A, two additional practical constraints came to light:

* **Per-chunk limits**: Individual chunks can cap how many times the same tile appears, preventing identical trees from spawning side by side.
* **Tile subtypes**: Farm stretches reserved for crops are controlled through subtypes, allowing placement weights to remain fixed.

Together, these controls let environment artists tune overall frequency across a region while dictating exactly where specific landmarks belong along a route. [32:39, why the weight was hard to use](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1959s) · [36:21, the balancing tool](https://www.youtube.com/watch?v=9j3I3owY8a8&t=2181s) · [47:42, chunk-level repetition](https://www.youtube.com/watch?v=9j3I3owY8a8&t=2862s) · [53:11, subtypes and fixed weights](https://www.youtube.com/watch?v=9j3I3owY8a8&t=3191s)

## A Practical Seed-Comparison Workflow for Prototypes

When testing a similar generator in an early prototype, a helpful diagnostic approach is to build a farm map and run it twice using the same fixed set of seeds:

1. **Log baseline geometry on the first pass**: Record node connectivity and the sharpest turn angle on each generated map to confirm the route behaves well for the camera.
2. **Measure spacing and framing on the second pass**: Adjust a few decor weights, regenerate, count landmark frequency and spacing per road segment, and capture screenshots from the chase camera behind the coach.

If every path connects properly yet the open farm feels as boxed-in as a city street, spacing out focal props and tuning the density of adjoining stretches together—then replaying the exact same seed—makes it clear which tile clusters blocked the sightline and whether the adjustment opened the view back up.
