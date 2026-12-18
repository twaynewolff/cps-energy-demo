---
id: home-hero
version: 0.1.0
lifecycle: interim
---

# Home hero

## 1. Requirements

## 2. Rules and reasons

the live home hero row (.row.home-hero): a linked banner image
(8/12 from 1200px) beside the "Manage My Account" sign-in panel (4/12):
orange rule, navy panel, the authored heading, username / password fields,
the orange Log In button and the authored account links.
Roles are read from the content, never from cell positions:
  paragraph holding a picture -> banner (its link kept as authored)
  heading                     -> panel title
  list / anything else        -> account links under the button
  a second heading and what follows -> the logged-in state of the panel
    (hidden at rest, as live; shown by the account script)
Authored nodes are moved into the slots, never rebuilt.
The form posts to the source's existing sign-in endpoint (dynamic-features
row 4, interim) exactly like the header's sign-in dropdown.
@ew-exempt form chrome (field labels, placeholders, "Log In", the validation
  message) is generated UI, the same strings as the header's sign-in form
@param {Element} block the block element
