---
name: "CPS Energy"
colors:
  background: "#ffffff"
  text-primary: "#002c73"
  primary: "#173464"
  secondary: "#e57310"
  surface: "#e8ebf0"
  accent-1: "#545351"
  accent-2: "#0d1d37"
  accent-3: "#292826"
typography:
  h1:
    fontFamily: "Helvetica, Arial, sans-serif"
    fontSize: "48px"
    fontWeight: 500
  h2:
    fontFamily: "Helvetica, Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 500
  h3:
    fontFamily: "Helvetica, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 500
  h4:
    fontFamily: "Helvetica, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 700
  h5:
    fontFamily: "Helvetica, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 700
  body:
    fontFamily: "Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  primary: "8px"
  secondary: "12px"
  pill: "9999px"
spacing:
  "5": "5px"
  "10": "10px"
  "15": "15px"
  "20": "20px"
  "30": "30px"
  "40": "40px"
  section: "30px"
  gap: "30px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "{rounded.primary}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.background}"
    rounded: "{rounded.primary}"
    padding: "10px 16px"
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.secondary}"
    padding: "20px"
  input:
    rounded: "{rounded.primary}"
    padding: "10px 14px"
---

<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-12-17T16:57:51Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/pages/
  synthesizedInputs: []
  stardustVersion: 1.0.0
-->

# CPS Energy — current design (descriptive)

## Overview

A utility-company portal in a corporate, information-dense register. Every page sits in a centred container on a white field under a navy (#173464) masthead with the orange-and-blue CPS logo, a search field, an Español toggle and two pill-cornered header buttons. A white mega-menu bar with six navy labels follows. Content is assembled from a small set of AEM components: image-on-top shadow cards, gray icon tiles, dark-blue title bars, orange-headed link lists and full-width image banners. The footer is a five-column link grid with a social row.

## Colors

- **Navy primary (#173464)** — masthead, primary buttons, title bars.
- **Deep blue text (#002c73)** — navigation labels, links and headings.
- **Orange secondary (#e57310)** — link-list headers, login button, list bullets.
- **Surface gray (#e8ebf0)** — icon tiles and panels.
- **Body text grays (#545351, #292826)** and **ink navy (#0d1d37)** for menu links.
- Background is pure white (#ffffff).

## Typography

Two families: a Helvetica system stack for headings and much of the chrome, and Roboto (Google Fonts, 400/500/700) for body copy and buttons. Headings are medium weight (500) at 48/30/24 px for h1–h3; h4 is 20 px bold, h5 14 px bold. Body runs 14–16 px at about 1.5 line height. The scale is ad hoc.

## Layout

A Bootstrap 12-column grid in a centred container; three-up and four-up card rows, two-column promo tiles, and a 5-column footer. Spacing follows the AEM "spacehorizontal" spacer component in 5 px multiples.

## Elevation & Depth

Flat with a light shadow: rgba(16,24,40,0.05) 0 1px 2px on controls and a soft card shadow on teasers. No gradients.

## Shapes

8 px radius on buttons and inputs, 12 px on cards; pill radius on chips.

## Components

- **Site header** — navy band, logo, search, Español, Contact Us, Manage My Account.
- **Mega menu** — six items, each opening three-column link panels.
- **Card teaser** — image on top, title, short copy, navy button.
- **Icon tile** — gray tile with a line icon and a label.
- **Title bar** — dark-blue bar carrying an h1/h3.
- **Link list** — orange header bar over an underlined link list.
- **Footer** — five link columns, legal line and social icons.

## Do's and Don'ts

- Do keep the navy/orange pairing and the white page field.
- Do keep component copy short and task-oriented ("Ways to Pay", "Outage Center").
- Don't introduce gradients or heavy shadows — the surface is flat.
- Don't restyle the masthead; it is the one constant across pages.
