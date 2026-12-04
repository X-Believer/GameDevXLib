---
title: When the stick points into a wall, where can the character move?
subtitle: Chapter 1 of Volume I separates clearance from sliding direction. A straight wall makes it easy to work through both.
kind: 章节研读
group: 腾讯游戏开发精粹 · 第一卷
categories:
- books
- engine
sourceAuthors:
- 郑贵荣
- 叶劲峰
keywords: stick input, signed distance field, SDF, bilinear sampling, collision response
status: 图书馆正版试读选节研读
sources:
- label: OverDrive · select Read a sample for the cited sections
  url: https://sails.overdrive.com/media/11727959
- label: Publishing House of Electronics Industry · Volume I
  url: https://www.phei.com.cn/module/goods/wssd_content.jsp?bookid=54618
---

From above, the character’s center still looks clear of the wall while its shoulder has clipped into it. Try one query for that frame. Is the distance left between the current center and the wall enough for the character’s body to fit?

## Distinguish the center of the character from its edge

In Chapter 1, Sections 1.2–1.4, Zheng Guirong and Ye Jinfeng discuss signed distance fields for top-down maps. A positive value means the sample point is outside an obstacle, and its magnitude gives the distance to the boundary. Because the character has a radius, its body can overlap a wall while its center remains in open ground. The authors precompute distances for static terrain on a grid, interpolate nearby grid samples at runtime, and compare the result with the character’s radius. [Volume I sample](https://sails.overdrive.com/media/11727959)

## Work it out for a straight wall

Let the wall be x = 0 and the walkable side x > 0. A character of radius 0.4 centered at x = 0.3 has a positive distance sample. That distance is 0.1 less than its radius, so the body already overlaps the wall. Suppose the requested motion is (−3, 4). The first component goes into the wall and the second runs along it. With outward normal (1, 0), retaining the tangential component gives (0, 4). This determines the slide direction. Renormalizing it to the original speed is a separate design decision that changes how grazing the wall feels.

## Where does a coarser map give itself away?

Distances vary smoothly along a straight wall, which makes an undersampled grid hard to spot. Run the same route through a narrow corridor and a concave corner, draw sampled distance, estimated normal, and final displacement, then retrace the route. If the character keeps changing direction at cell boundaries, check whether the estimated direction jumps. If the centerline never has enough clearance for the character’s radius, examine the map resolution and the corridor design. Section 1.5 takes up back-and-forth movement near concave obstacles. [Publisher’s contents](https://www.phei.com.cn/module/goods/wssd_content.jsp?bookid=54618)
