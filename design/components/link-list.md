---
id: link-list
version: 0.1.0
lifecycle: interim
---

# Link list

## 1. Requirements

## 2. Rules and reasons

link hub: banner (title baked into the image) over columns of
orange-headed link lists (live listdynamic .childNav in a cq-colctrl-lt1 grid).
Contract: design/components/link-list.json

Content model (rows and cells may be omitted or added):
  | link-list                                              |
  | <h1> page title + banner image (optional intro row)   |
  | <p> list heading, <ul> links, <p> heading, <ul> …     |  ← one row per column

Decode tier: intro row template-slotted, columns reconstructive. Authored
nodes are MOVED, never rebuilt: headings → .link-list-title (visually hidden;
the banner carries the title), images → .link-list-hero, each paragraph
starts a .link-list-group and the following lists join it. Bullets are CSS.
