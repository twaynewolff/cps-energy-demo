---
id: footer
version: 0.1.0
lifecycle: interim
---

# Footer

## 1. Requirements

## 2. Rules and reasons

CPS Energy footer (link columns + legal bar), template-slotted.

Reads the /footer document (override with `footer` metadata):
  section 1 — one list per column: the first item is the column's header link, every
              other item one link tile (or rich text — the Contact Us column)
  section 2 — the logo image, the legal line (paragraph) and the social list (links
              wrapping icon images)
Authored nodes are MOVED into the live footer DOM; nothing is rebuilt from text.
