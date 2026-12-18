---
id: header
version: 0.1.0
lifecycle: interim
---

# Header

## 1. Requirements

## 2. Rules and reasons

CPS Energy chrome (mobile bar, masthead, mega menu, off-canvas drawer, search).

Reads the /nav document (override with `nav` metadata), sections in this order:
  1. brand — the logo link
  2…n. one section per mega-menu panel — a paragraph with the panel's title link
       (its text is the top-level label), then one list per panel column; a nested
       list under an item is its third level; `<em>` inside an item link is its tag
  tools — a list: the search label (plain text), the language link, Contact Us,
       Manage My Account
  account (optional) — headings + lists of the Manage My Account sign-in panel
Template-slotted: authored nodes are MOVED into the live chrome DOM; the mobile bar
and drawer get presentational clones. Pages with `template: home` (or the home path)
hide the Manage My Account pill — the home hero carries the sign-in.
Search (dynamic-features row 5): results from /query-index.json render in the widget.
