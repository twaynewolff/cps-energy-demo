---
id: icon-card
version: 0.1.0
lifecycle: interim
---

# Icon card

## 1. Requirements

## 2. Rules and reasons

the live "gray icon tile" grid (.stepbox .gray-tile in rows of three).

Authored rows (reconstructive, classified by content, never by index):
- a row holding an <h1>: the lead — banner picture + the page heading
  (the heading is visually hidden; the banner image carries the title as on live)
- any other row: one tile — icon picture | title (a heading, else the first text
  paragraph followed by more text — live renders it as p.h4), body text, a link paragraph

Authored nodes are MOVED into the layout wrappers (EW1); the full-tile
overlay link is presentational (no text, aria-label only).
