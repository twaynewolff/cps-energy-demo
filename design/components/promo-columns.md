---
id: promo-columns
version: 0.1.0
lifecycle: interim
---

# Promo columns

## 1. Requirements

## 2. Rules and reasons

linked promo images side by side, then a centred title with
hairlines and a body text (live cq-colctrl-lt0 cmp-image pair + .heading-text + cmp-text).
Contract: design/components/promo-columns.json

Content model (rows and cells may be omitted or reordered):
  | promo-columns                                  |
  | linked image          | linked image  | …      |  one cell per promo column
  | heading (h1–h4; this page: h1 styled as the live h3) |
  | body text                                      |

Decode tier: template-slotted. Authored nodes are MOVED by role, never rebuilt:
a cell holding an image → one .promo-columns-col; headings → .promo-columns-heading;
everything else → .promo-columns-text.
