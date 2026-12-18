---
id: image-tile
version: 0.1.0
lifecycle: interim
---

# Image tile

## 1. Requirements

## 2. Rules and reasons

tile hub grid: navy title bars over image tiles with a "Learn More"
button pinned to the tile's bottom-right corner, plus optional link-list items
(orange title bar, caret bullets). Items flow column-major into three columns
(ceil(n / 3) items per column), the live cq-colctrl layout.
Contract: design/components/image-tile.json

Content model (one row per item; cells may be split or merged freely):
  | image-tile                                          |
  | <h2> grid heading (optional, visually hidden)       |
  | <h3> tile title | image | Learn More link           |  ← tile (row has an image)
  | title paragraph + <ul> of links                     |  ← link list (row has a list)

Decode tier: reconstructive (repeat group). Rows are classified by content, never
by index; authored nodes are MOVED into wrappers (EW1), nothing is rebuilt.
