---
id: title-bar
version: 0.1.0
lifecycle: interim
---

# Title bar

## 1. Requirements

## 2. Rules and reasons

page title band: navy heading bar, dodger-blue rule, optional banner image.
Contract: design/components/title-bar.json

Content model (one cell per row, any order; rows and cells may be omitted):
  | title-bar                     |
  | <h1> page title (+ any text)  |
  | banner image (optional)       |

Decode tier: template-slotted. Authored nodes are MOVED by role, never rebuilt:
headings/paragraphs → .title-bar-heading, pictures/images → .title-bar-media.
The rule strip is decorative (CSS only).
