---
id: row-tile
version: 0.1.0
lifecycle: interim
---

# Row tile

## 1. Requirements

## 2. Rules and reasons

live icon row tile (.duxp-teaser-row-tile): one row per tile with an
icon picture, the copy, and a link paragraph ("More Info"); the whole tile is that
link (card-as-link: the href is read, the inner anchor unwrapped, its text kept).
Tiles fill two columns top to bottom (live lt0 1/2 + 1/2), stacked on phones.
Authored nodes are moved into the tile slots, never rebuilt.
@param {Element} block the block element
