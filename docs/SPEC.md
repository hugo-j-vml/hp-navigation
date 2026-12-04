# Header behaviour spec

Status: skeleton. Filled in as the Figma designs and the final IA are agreed.

## 1. Props contract

See `src/components/Header/types.ts`. Which fields are editor-controlled in the
CMS and which are fixed in code is still to be decided.

## 2. States

To document, with a Figma frame reference for each:

- Default (all panels closed)
- Panel open (per top-level item)
- Hover and keyboard focus on triggers and links
- Mobile: menu closed, drawer open, nested level open

## 3. Interactions

| Trigger | Result | Timing and easing |
|---|---|---|
| Click a top-level item | Opens its panel; closes any other open panel | tokens: `--duration-base`, `--ease-standard` |
| Click the open item again | Closes the panel | as above |
| Press `Esc` with a panel open | Closes it and returns focus to its trigger | immediate |
| Click or tap outside the header | Closes the open panel | as above |

## 4. Keyboard and accessibility

- Triggers are `<button>` elements with `aria-expanded` and `aria-controls`.
- Closed panels are `inert`, so they cannot be tabbed into or read out.
- Visible focus ring on every interactive element.
- Motion respects `prefers-reduced-motion`.
- Target: WCAG 2.2 AA. Automated checks cover part of this; a manual audit is
  still needed.

## 5. Breakpoints

To be agreed with the design.

## 6. Acceptance checks

To be written alongside each state, as plain pass/fail statements QA can tick
through, and as automated tests where practical.

## 7. Assumptions for the CMS team to confirm

To be listed as the IA settles (nesting depth, per-section promo content, extra
fields).
