---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-17T17:00:20Z
  againstInput: https://www.cpsenergy.com/
  readArtifacts:
    - stardust/current/design/
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.cpsenergy.com/,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: stardust/current/design/ → design/ (at 2026-12-17T17:00:20Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(empty — pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated 2026-12-17T17:00:20Z by the run's --hands-off flag (state.json handsOff: true); gates auto-resolve only after every quality gate passes.

## E2 link audit — named decision (2026-12-17)

- **Scope extension → repoint.** The page scope is fixed at the 7 planned pages. Every internal target outside it (168+ distinct source paths, e.g. outage-center, ways-to-pay-my-bill, contact-us) stays an absolute link to www.cpsenergy.com — the honest boundary; none is a capture gap of this run.
- **In-scope long-form path localized:** `/content/corporate/en/construction-and-renovation.html` (my-business "Learn More") → `/en/construction-and-renovation`, with a redirects-sheet row.
- **Kept verbatim from the source (source-side defects, not repaired — content preservation):** `https://awsqacms.cpsenergy.com/content/corporate/en/my-home/customer-assist-programs.html` on About Us (a QA host that does not resolve publicly — the live source page carries the same href); `http://twitter.com/cpsenergy` in the footer answers 520 to scripted fetches, 301 to a browser agent.
