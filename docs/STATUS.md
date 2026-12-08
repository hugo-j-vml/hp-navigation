# Status and next steps

Live preview: https://hugo-j-vml.github.io/hp-navigation/ (pick a variant
with `?ia=control`, `?ia=audience`, `?ia=problem-led`, `?ia=audience-simple` or `?ia=problem-led-simple`, `?ia=audience-tiles` or `?ia=problem-led-tiles`).

## Built

| IA | Desktop (1024px+) | Tablet (768 to 1023px) | Mobile (under 768px) |
| --- | --- | --- | --- |
| Audience-led | Designed and built | Designed and built | Designed and built, with drill-in |
| Control (production) | Rebuilt from grabs | Placeholder | Placeholder |
| Problem-led | Placeholder | Placeholder | Placeholder |
| Simple design, audience-led IA | Built (first pass) | Built (first pass) | Built (first pass) |
| Simple design, problem-led IA | Built (first pass) | Built (first pass) | Built (first pass) |
| Tiles design, audience-led IA | Built (first pass) | Built (first pass) | Built (first pass) |
| Tiles design, problem-led IA | Built (first pass) | Built (first pass) | Built (first pass) |

Also built: the demo bar (variant picker), the
static homepage snapshot under the headers, and the GitHub Pages workflow.

## Next

1. **Control tablet and mobile.** Waiting on grabs of the production menu in
   its open and drill-in states.
2. **Problem-led design.** Waiting on Figma frames. The simple design now
   shows the problem-led IA in the meantime.
   **Simple design.** Only the bar is designed in Figma; the mega menu is a first
   pass to test and refine (see `docs/SPEC.md` section 1e).
3. **Featured photos** for the control's Faults & outages, Help & support
   and Your community panels (currently a grey block).
4. **Acceptance checks.** Turn the checklist in `docs/SPEC.md` section 4 into
   automated browser tests once the interactions are settled.
5. **Housekeeping.** GitHub Actions warns that Node 20 actions are
   deprecated; bump the action versions.

## Open questions

Design:

- Audience-led: 8 menu items against 5 designed on desktop (the row wraps).
  Levels below one under a panel link or menu item are not designed.
- Audience-led: the region selector is on tablet and mobile but not the
  desktop frame. Log in is in the bar on tablet but in the menu on mobile.
- Audience-led: the featured card is global, with no per-section content and
  no compact version. There is no designed closed-state Menu icon (a
  placeholder hamburger is used).
- The dark red hover colour is sampled, not from the brand file.

Client and technical:

- Confirm the breakpoints (768 and 1024) with the client's developers.
- Confirm whether production opens panels on hover (the control assumes
  click).
- Confirm the CMS stack (Optimizely is inferred, not confirmed).
- Decide whether the public repo is acceptable long term, or add a password
  gate.

The full list of assumptions is in `docs/SPEC.md`.

## Rebuilding generated content

| What | Command | Notes |
| --- | --- | --- |
| IA fixtures from the spreadsheets | `npm run ia` | Reads `docs/ia/*.csv` |
| Control header content and icons | `python3 scripts/build-control-header.py` | Reads `docs/source/control-header-props.json` |
| Homepage snapshot | `python3 scripts/build-reference-page.py <folder>` | `<folder>` holds a browser "Save page as, complete" copy. Needs `pip install beautifulsoup4 pillow`. Run from the repo root |

To refresh the control content, replace the JSON file with the `data-props`
value from the live header. To refresh the snapshot, save the homepage again.
