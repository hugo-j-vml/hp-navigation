# Decisions

Why the prototype is built the way it is. Each entry says what was decided,
why, and what would change it. Newest decisions go at the bottom.

## Purpose and approach

**1. A reference implementation and open spec, not production code.**
The client's developers will build the real thing in Optimizely. This repo
shows the design, the properties each component takes and how it behaves, so
a developer can be told "build it exactly like this". Nothing here is meant
to be deployed to the client's site.

**2. Plain CSS and minimal React, no UI, CSS or animation frameworks.**
Animations, transitions and styling must be easy to lift into another stack.
Everything is ordinary CSS with custom properties, and each component has one
`.tsx` and one `.css` file. Motion durations are tokens and drop to 0 under
`prefers-reduced-motion`.

**3. Design tokens use the Figma variable names.**
`core/blue` becomes `--color-core-blue`, and so on (`src/styles/tokens.css`).
That lets a developer map straight from Figma. Values not in Figma (for
example the dark red) are marked as sampled in the file.

**4. Components take props shaped like the production header's data.**
Production renders the header on the server (.NET) and mounts React on it
from a `data-props` JSON blob (`data-js-inject-react="features/Header/Header"`).
Our components take plain props, and `src/fixtures/` stands in for the CMS.
Inferred from the pasted HTML; the client's stack was never confirmed.

**5. The IA lives in spreadsheets.**
`docs/ia/*.csv` (one column per level, one row per label) is turned into typed
fixtures by `scripts/build-ia.mjs`. Change the sheet, run `npm run ia`.

**6. One header design per IA.**
Three IAs (control, audience-led, problem-led), each with its own design. A
variant is picked in the demo bar or with `?ia=control|audience|problem-led`.
Until a design exists an IA uses the plain placeholder header.

## Delivery

**7. Personal GitHub repo, public, published on GitHub Pages via Actions.**
The client's enterprise repos could not be connected to the tooling used to
build this. Public is accepted for now because the work isn't sensitive, and
the client is reminded. A front-end password gate was discussed and
deliberately not built.

**8. Commit titles are short and describe the work.** No "deploy" commits.
Line endings are fixed to LF with `.gitattributes` and `.editorconfig` to
avoid cross-platform warnings.

**9. The Beausite font files are in the repo.** The client holds the licence
and uses the font on its own site.

## Header behaviour

**10. Click to open (confirmed by design).** Menu items open their panel on
click, not hover. Esc closes and returns focus, as do an outside click and
moving focus out. Closed panels are `inert`.

**11. Breakpoints: desktop 1024px and up, tablet 768 to 1023px, mobile under
768px.** An assumption taken from the site's own CSS. Confirm with the
client's developers.

**12. Colour rules (confirmed by design).** Text, icons and the logo are navy
everywhere. Core blue is only the Log in button fill. Hover turns text brand
dark red (#790B03, sampled from the hero band, so confirm against the brand
file). Nothing is underlined. The Log in button changes its fill on hover,
because red text on blue is unreadable.

**13. Tablet and mobile share one "compact" component.** Both designed frames
use the same pattern (bar plus a menu that drills in), so one component with
a layout flag covers both. Tablet drill-in is assumed to match mobile.

**14. The audience-led header keeps the selected audience in a wrapper.**
Resizing between desktop and compact layouts does not lose it.

## Control (current production header)

**15. Built from the site's own header data and design grabs.** The content
and icons come from the production header data
(`docs/source/control-header-props.json`); layout is measured from grabs. It
is a rebuild for comparison, so measurements are close, not exact.

**16. Below 1024px the control shows the plain placeholder** until production
tablet and mobile menu states are supplied.

## Context and tooling

**17. The homepage snapshot is a static iframe.** To judge menus over real
content, a browser-saved copy of the homepage is stripped of scripts and the
header and shown in an iframe. The iframe stops the site's 212KB stylesheet
leaking into the header components, and `inert` keeps it out of the tab order.
Textured backgrounds and the carousels' behaviour were not in the capture and
are replaced by plain colours and a frozen state. The snapshot is demo-only
and not part of the spec.

**18. Live-site content is captured by the designer in their own browser.**
The live site is behind a bot challenge. Nothing here tries to get round it.

**19. Reset rules use `:where()`.** Resetting list and link styles with
`:where(.component)` keeps their specificity at zero so component styles win.
(Resets with normal specificity once overrode button text colour and panel
padding.)

## 20. Navigation content width is capped at 1200px

The site's content area is 1200px wide, so no part of the navigation (logo,
items, panels, featured column) extends beyond it. `--nav-container-max`
(1200px) and `--nav-gutter` set this in `tokens.css`; every header container
uses `max-width: calc(var(--nav-container-max) + 2 * var(--nav-gutter))` so the
content is exactly 1200px wide on large screens and keeps a gutter on narrower
ones. Backgrounds, borders and the scrim still run edge to edge. Earlier
builds used 1420px, taken from the Figma frame. At 1200px the audience-led
menu row no longer fits on one line, so it wraps to two.

## 21. "Simple" design type, tried with both new IAs

A new design type, `SimpleHeader`: the slim bar from the Figma frame "nav |
combo | large" with a Menu button that opens a mega menu. It is not tied to an
IA, so the same component shows the audience-led and the problem-led trees
(`?ia=audience-simple`, `?ia=problem-led-simple`). The mega menu is a first
pass: the Figma frame covers the bar only.

Principles: no navigation should ever wrap (a bar that needs to wrap is the
flaw this redesign set out to fix), and deeper levels are revealed as the
visitor interacts rather than shown all at once. One column model covers all
screen sizes: 4, 2 or 1 columns visible, with a Back button once the path is
deeper than that. Columns open on click, tap or arrow key only.

## 22. Click for function, hover for flourish, in every variant

Nothing is revealed or opened by hover. Hover is unreliable and does not exist
on touch screens, so every interaction works by click or tap (and keyboard).
Hover is only a visual cue: text turns brand dark red. Panels in the audience-led,
control and placeholder headers already worked this way; the simple header's
hover-to-reveal columns were removed.

## 23. "Tiles" design type

The second new design, from the Figma mock "Option 1 · Card grid": the simple
bar with a mega menu showing two levels only, as a grid of tiles. The aim is
less clutter by showing fewer levels, not by restyling the same amount of
links. It runs with both IAs (`?ia=audience-tiles`, `?ia=problem-led-tiles`).
The audience-led IA uses pills for its three audiences. The problem-led IA has
seven topics, which cannot fit a row of pills without wrapping (the thing this
redesign avoids), so it uses a left rail instead. Tile summaries come from the
CMS description, or fall back to the first titles beneath the item.

**24. Icons come only from the design system.** The tiles menu icons are exported from the design system `icons` component set (32px), not hand-drawn. The earlier hand-drawn set was removed. Icon-to-tile matching is a keyword placeholder pending CMS data.

**25. Tiles menu has a fixed height.** The panel keeps one height when switching tabs so the page does not jump. Desktop uses a minimum height; tablet and mobile fill the screen below the bar.

**26. Temporary password screen.** The prototype opens on a password screen (`PasswordGate`). It is a stopgap that keeps casual visitors out, not security: the check runs in the browser and the content is still in the page bundle. Only a SHA-256 hash of the password is stored. It will be removed when the prototype moves to private hosting with real access control. To change the password, replace the hash (instructions are in the component).

**27. Centred design (desktop only first).** From the Figma mock "Centred": a centred logo over one row of level 1 items, with a full-width panel of columns and a 300px module. For the seven problem-led topics Search and Log in move up beside the logo so the topics have the full row. The faults and outages item replaces the featured card with a large phone number module (13 23 51), so there is no separate Outages link. Tablet and mobile are not designed yet and use the simple header.

**28. Morphing search in Centred, Simple and Tiles.** One shared component. Where the bar has no room beside Search (below 1024px) the open field covers the bar instead of growing, so the layout never wraps or overflows. The Control and legacy designs are unchanged.
