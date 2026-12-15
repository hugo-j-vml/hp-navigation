# Header behaviour spec

Status: draft. Each header is built from Figma frames or design grabs, so
anything not visible in them is an **assumption**, marked as such below and
to be confirmed by design. See `docs/STATUS.md` for what is built and
`docs/DECISIONS.md` for why.

There is one header design per IA. The audience-led IA (sections 1 and 1b) and
the control (section 1c) have designs. The problem-led IA uses a plain
placeholder header until its design arrives.

Design source: Figma file "Website | Project Phoenix", frame `nav.update`
(desktop, 1200px content width).

## 1. Audience-led header

### Structure

1. **Primary bar** (min height 142px): logo on the left; on the right a utility
   row above the main menu row.
2. **Utility row** (72px): audience switcher on the left (Home, Business,
   Contractors & installers); Log in button, Support and Search
   on the right.
3. **Main menu row**: the selected audience's menu items, followed by the shared
   items (see the data contract).
4. **Panel**: opens under the bar, full width. Two columns of links on the left
   and a featured card (402px wide) on the right.

### Data contract

See `src/components/AudienceHeader/types.ts`. How the IA maps onto the design:

| IA level | Shown as |
|---|---|
| Level 1 (audience items: Home, Business, Contractors & installers) | Audience switcher pills |
| Level 2 under the selected audience | Main menu items |
| Level 1 items that are not audiences (Our community, Outages & safety) | Shared menu items, appended for every audience; their level 2 children fill the panel |
| Children of a menu item | The panel links (title, plus an optional description) |

- A menu item with no children is a plain link with no chevron (assumption).
- Panel links are only the next level down. Deeper levels (the audience-led IA
  goes five levels deep) are **not shown** in the panel.
- Links fill two columns, top to bottom then across, balanced by count.
- The featured card is one global card in the prototype. Whether it varies per
  menu item or is editor-chosen is to be decided.
- Panel descriptions are optional and currently not in the IA data.

### Design tokens

All values live in `src/styles/tokens.css` and use the Figma variable names:
`core/blue #0E3782`, `core/navy #001E3C`, `core/orange #C54630`,
`sky/light 50 #DFEDFF`, `neutral/black 20 #CCCCCC`; spacing 4/8/12/16/20/24;
Beausite Classic at 14, 16 and 18px; shadow `0 4px 20px rgba(0,52,79,0.08)`.

### Interactions

| Trigger | Result |
|---|---|
| Click a menu item that has children | Opens its panel; closes any other open panel |
| Click the open item again | Closes the panel |
| Press `Esc` with a panel open | Closes it and returns focus to its trigger |
| Click or tap outside the header | Closes the open panel |
| Move keyboard focus outside the header | Closes the open panel |
| Click an audience | Switches the main menu to that audience and closes the panel (prototype only; in production each audience links to its section and the current one is marked) |

Timing (assumption): the panel fades and slides 4px over 200ms with the
standard easing curve; the chevron rotates 180° over the same time.
Under `prefers-reduced-motion` all durations are 0.

### Assumptions to confirm with design

- Click to open, rather than hover.
- Open state: the chevron flips. There is no underline or other marker on the item.
- Hover: text turns brand dark red (`--color-core-dark-red`, #790B03, sampled
  from the hero band, so confirm the exact value). Nothing is underlined.
  The filled Log in button changes its fill to dark red instead, because red
  text on blue is unreadable.
- Focus: 2px blue outline.
- Selected audience: the pill style shown in the frame (light blue, semibold).
- Menu items without children have no chevron.

### Open design questions

- **Menu width.** The frame shows 5 menu items. With the audience-led IA, "For
  home" has 6 items plus 2 shared ones. The prototype wraps the row onto a
  second line so nothing overflows or is hidden. Decide: fewer items, a "more"
  pattern, smaller spacing, or a two-line menu by design.
- **Depth.** What happens to levels below the panel's links?
- **Mobile and tablet.** Designed (see section 1b). Open questions are listed there.
- **Search, Support, Log in.** Behaviour beyond being links is not specified.

### 1b. Tablet and mobile ("compact" layout)

Source frames: tablet "nav | menu | medium" (768px) and mobile "nav | menu |
small" (390px), plus the mobile drill-in frame.

**Which layout shows.** Desktop from 1024px, tablet 768 to 1023px, mobile under
768px (breakpoints are an assumption; see `breakpoints.ts`). The selected
audience is kept when the window is resized across layouts.

**Structure.**

- Bar (64px, shadow, bottom border): logo, then Support, Search and Menu
  buttons separated by 1px left borders. On tablet the buttons show text labels
  and Log in sits in the bar. On mobile they are icon only (with `aria-label`s)
  and Log in is a full-width button at the foot of the menu.
- Menu (opens under the bar, fills the rest of the screen, scrolls if needed):
  1. Audience switcher. Tablet: three equal columns. Mobile: content width.
     The selected audience has a light blue pill and semibold text.
  2. Menu items, 48px rows. Items with children show a chevron and drill in.
     Items without children are plain links with no chevron.
  3. Log in (mobile only), then "Select your region: *name*" link.
- Drilled view: a Back row, the item's children as rows, then an orange
  "Explore *item*" row linking to the item's own page. Only one level of
  children is shown, as designed.

**Interactions.**

| Action | Result |
| --- | --- |
| Menu button | Opens or closes the menu. Icon swaps between menu and close; `aria-expanded` updates |
| Item with chevron | Drills into that item. Focus moves to Back |
| Back | Returns to the list. Focus returns to the item |
| Audience | Switches the item list and resets any drill-in (prototype only) |
| Esc | Closes the menu and returns focus to the Menu button |
| Focus moves outside the header | Closes the menu |

While open, page scrolling is locked. The menu fades in over 200ms
(`--duration-base`); zero under `prefers-reduced-motion`. A closed menu is
`inert`.

**Assumptions to confirm with design** (the frames show only the open state):

- Breakpoints 768 and 1024.
- The closed-state Menu icon is a placeholder hamburger; none is designed.
- Open and close behaviour: fade, fixed overlay, scroll lock, no focus trap.
- Tablet drill-in is the same as mobile (only mobile is designed).
- "Explore X" text is derived from the item title.
- Text, icons and the logo are navy in every layout. Core blue is kept only
  for the Log in button fill.

**Open design questions.**

- Region selector appears on tablet and mobile but not on the desktop frame.
  Is it missing on desktop, or compact only?
- Log in is in the bar on tablet but in the menu on mobile. Confirm intended.
- The frames show 4 items; the audience-led IA has 8. The menu scrolls.
- Levels deeper than one under a menu item are not designed.
- The featured card shown on desktop has no compact equivalent.

## 1c. Control header (current production navigation)

Rebuilt from design grabs of the live site (For home, For business and
Contractors & installers panels open) and the site's own header data. Desktop
only, from 1024px. Below that the prototype shows the plain placeholder until
tablet and mobile grabs are supplied. Measurements come from the grabs, so
they are close rather than exact.

**Structure.**

- Header: logo (150 x 56) at left. At right, utility links (Contact us, Login,
  Search; icon and text) over a menu row with a 1px line above it. Menu items
  are right aligned with 32px between them, 16px semibold. The header is
  about 134px tall with a 1px bottom border.
- Panel (opens under the header, full width, white): a content area and a
  featured column in a 1200px container.
  1. Heading: section name in 24px semibold with an orange arrow, linking to
     the section.
  2. Links: two columns, each a 32px icon and a 16px semibold label, 48px
     rows. The order is left, right, left, right.
  3. "Popular pages": 24px semibold heading, then equal-width grey buttons
     with 24px between them. A section with none hides the whole group.
  4. Featured column (486px wide, light grey, sized by its own content): a
     402 x 210 image, linked title and summary.
- The open menu item turns orange.
- The page behind an open panel is dimmed (30% black) and blurred.

**Interactions** (assumed; the grabs show only the open state).

| Action | Result |
| --- | --- |
| Click a menu item | Opens its panel. Any other open panel closes |
| Click the open item again | Closes it |
| Esc | Closes the panel and returns focus to its menu item |
| Click the dimmed page | Closes the panel |
| Move keyboard focus outside the header | Closes the panel |

The panel fades and slides 4px over 200ms. Closed panels are `inert`.

Hover: same as the audience-led header. Text turns dark red, nothing is
underlined.

**Data.** `src/fixtures/controlHeader.ts` holds the production content:
6 sections, their links (with the production SVG icons), popular pages and
featured pages. Child links that production holds under some links are not
shown in any grab, so they are not included.

**Assumptions and gaps.**

- Production may open panels on hover; confirm with a live check.
- Featured photos exist only for the first three sections (cropped from the
  grabs, so low resolution). The other three show a grey block in the image
  slot. Production images are 402 x 210 crops.
- Featured summaries are plain text. Production wraps them in HTML.
- Text and headings are navy as agreed, where production uses blue.
- Tablet and mobile production designs are not built.

## 1d. Page content under the header (demo only)

The prototype shows a static snapshot of the current homepage under the
header, so menus can be judged over real content. It is always shown. It is not part of the design:
header styles do not depend on it, and it is shown in an iframe so the site's
own CSS cannot leak into the header components. See
`public/reference/home/README.md` for how it was captured and changed.

## 1e. Simple header (mega menu, any IA)

Source: Figma "nav | combo | large" (1200 x 88). Only the bar is designed; the
mega menu below it is a first pass built from the other mega menus, to be
tested and refined.

Component: `SimpleHeader`. Props (`src/components/SimpleHeader/types.ts`):
`logo`, `sections` (the IA tree), `menuLabel`, `login`, `search`, `outages`.
The same component shows the audience-led or the problem-led IA.

Bar: 88px high, content no wider than 1200px. Logo on the left. On the right,
four items with an icon, 8px gap and 20px side padding: Menu (button), Log in,
Search, and the fault line "Outages: 13 23 51" (all four labels 16px). The Menu icon is
nudged up 1px so it lines up with its label. Nothing wraps. Text goes navy to dark red on hover, with no underline.
While the menu is open the Menu icon becomes a close icon.
Icons take the label's colour (CSS mask filled with `currentColor`), so on hover
the icon and label both go dark red, and the Menu item stays dark red while the
menu is open. Login, Search and Outages icons are 28px (Search 23x22), a touch
smaller than the 32px box before; the hamburger and close icons keep their size.

Selected items (the open parent in each column) show a dark red label and
chevron, and keep the light grey fill. The chevron is a CSS mask filled with the
text colour, so it also goes dark red on hover. Simple design only.

Mega menu: opens under the bar on click of Menu, full width, with the page
dimmed and blurred behind it. Content is limited to 1200px. It reveals the IA
one column at a time:

- Column 1 is level 1. The first item is already chosen when the menu opens
  (desktop and tablet), so the second column is never empty.
- Choosing an item that has children shows them in the next column. This
  works to any depth. Click or tap it, or press Right arrow. Hover never
  reveals a column, because hover is unreliable (and does not exist on touch
  screens); it is only a visual cue (the text turns dark red).
- Items without children are plain links.
- Every column after the first starts with a heading: the parent's name (22px
  semibold, a step above the 18px items), with no arrow. It links to the parent
  page, because choosing a parent only reveals its children. The root column is padded down to line up with
  the lists beside it.
- The chosen item has a pale grey background. Chevrons mark items that open, and
  nudge 4px to the right on hover.

Fixed height (tablet and desktop): the menu never changes height as items are
chosen. Its minimum height (the `minHeight` prop) is set to the tallest column in
the IA: 34rem (544px) for audience-led, 29.5rem (472px) for problem-led. Measure
it again whenever the IA changes. Mobile is a drill-in list and sizes to content.

Columns visible: 4 from 1024px (3 in the problem-led variant, via the
`desktopColumns` prop, so each column is wider and labels do not wrap), 2 from 768px, 1 below that. When the chosen path
is deeper than the visible columns, the earlier ones are hidden and a Back
button appears, so mobile works as a drill-in list without a separate design.
In the bar: from 1024px all four items show their text. On tablet (768 to
1023px) the fault line shortens to "Outages" (the `outages.shortTitle` prop).
Below 768px, Log in, Search and the fault line are icon only (their text stays
for screen readers), and Menu keeps its label next to the hamburger down to
360px wide; below that it is icon only too. The icons spread out as the screen widens (tight at 360px, 14px apart from about
416px). The bar never overflows or wraps.

Keyboard: Enter or Space on Menu toggles. Up and Down move within a column,
Right opens the item's children and moves into them, Left returns to the
parent. Esc closes and returns focus to Menu. Moving focus out of the header
closes it. The closed panel is `inert`.

Open design questions for this variant: whether the root column should show the audience
or problem items with a different weight, a featured card in the empty space on
the right, and how the fault line should look on mobile.

## 1f. Tiles header (tile grid menu)

**Bar layout (768px and up).** Menu and Search at the left, the logo centred (166px wide, 88px bar), Outages and Log in at the right (Figma "nav | combo | large"). The left and right columns are equal so the logo is centred whatever the width of each group. Tab order is logo, Menu, Search, Outages, Log in. Below 768px the bar is the simple header's mobile bar (logo left, icons right: Menu, Log in, Search, Outages). The simple layout keeps its own bar.

**Fixed height.** The panel never changes height between tabs. Desktop has a minimum height (34rem for pills, 32.25rem for the rail, sized to the tallest tab). Below 1024px the panel always fills the screen under the bar and scrolls if the content is taller.

**Section heading (problem-led rail).** Above the tiles, a 22px semibold link to the topic's landing page (the selected topic's name and a chevron that nudges right on hover). The tiles start level with the first item of the left list, one 3rem heading row below the top. On tablet and mobile the heading sits above the tiles under the topic row.

**Icons.** Every tile icon is exported from the design system's `icons` component set (32px, navy), stored in `src/assets/tiles/` and named after the design system icon. No icon is drawn for the prototype. Which icon a tile gets is a keyword placeholder (`ICON_RULES` in `src/fixtures/tilesHeader.ts`); in production the CMS would supply it.

Source: Figma "Option 1 · Card grid" on the Exploration page of the Navigation
QA file, built on the simple header's bar. Component: `TilesHeader`
(`src/components/TilesHeader/types.ts`). It reuses the simple header's bar,
panel and scrim styles, so the bar is identical (section 1e).

Menu: opens under the bar on click of Menu, content no wider than 1200px. Only
two levels are shown:

- A switcher chooses which level 1 item's children to show. Choosing is by
  click or arrow keys, never hover. The chosen item has a pale blue fill and
  semibold text.
- The tiles are the chosen item's children (level 2), in a grid: 3 columns on
  desktop, 2 on tablet, 1 on mobile. Each tile is a link with an icon, a title
  (18px semibold) and a one-line summary (14px, two lines at most). Hover is
  only a cue: grey fill and a dark red title.
- Level 3 and deeper are not in the menu; they live on each level 2 page.
- Tile summary: the item's `description` from the CMS, otherwise the first two
  titles beneath it ("Pay my bill, Understand my bill and 5 more"). Items with
  no children and no description show no summary. Icons are chosen by keyword
  in the prototype; production would take them from the CMS.

Tabs reserve their semibold width (a hidden copy of the label, `data-label` and
`::after`), so selecting a tab never shifts the others. No fixed pixel widths, so
CMS label changes still fit.

Switcher by IA (the `tabStyle` prop):

- Audience-led: `pills`. All five level 1 items (Home, Business, Contractors &
  installers, Our community, Outages & safety) are tabs in one row, styled
  alike; each shows its own children as tiles. On tablet and mobile the row
  scrolls sideways and nothing wraps.
- Problem-led: `rail`. Seven topics are too many for a row without wrapping, so
  they are a vertical list on the left (280px) and the tiles are two columns on
  the right. Below 1024px the rail becomes a row that scrolls sideways.

Keyboard: the switcher is a tab list (Left, Right, Up and Down move between
tabs); Tab moves on to the tiles. Esc closes and returns focus to Menu, and
moving focus out of the header closes it. The closed panel is `inert`.

Open design questions: whether the chosen audience or topic needs its own
heading link to its page (the switcher is a button, so the parent page is not
reachable from the menu), whether the descriptions should be written copy, and
whether tiles should show a second level on hover or press.

## 1g-2. Control IA in the designed layouts

The IA dropdown offers **Control IA (current site)** for Simple, Centred and Tiles (not the legacy designs). It is the current site's seven level 1 items (For home, For business, Contractors & installers, Faults & outages, Help & support, Your community, About us), generated from `docs/ia/control.csv` like the others.

- **Simple.** Works as is (any depth). Menu height fixed at 52.25rem, sized to Contractors & installers (11 level 2 items), the tallest.
- **Tiles.** A rail (seven items) with 3 tiles per row (`tileColumns`). Only two levels show as tiles; level 3 appears as the tile summary. Height fixed at 52.5rem (`minHeight`).
- **Centred.** Search and Log in beside the logo (seven items). Level 2 are headings and level 3 links; level 4 is not shown. Faults & outages (`/faults-and-outages`) gets the emergency module (`emergency.forHref`), the other six get cards. Height fixed at 33.5rem.
- The Control IA has far more links per item than the other two, so a fixed height sized to the tallest item leaves the shorter items with a lot of empty space in Simple and Tiles. Re-measure when the IA changes.

## 1h. Search field (Centred, Simple and Tiles)

Shared component `SearchField` (`src/components/SearchField/`). The Search action is a button that morphs into a field in place; the Control and the legacy designs keep a plain Search link.

- **Behaviour.** Click opens the field (200ms) and moves focus into it. Enter submits (`GET` to the search page, field `q`). Esc closes only the field and returns focus to the button (a second Esc then closes an open menu). Leaving an empty field closes it. A clear button (design-system close icon, 16px) appears once there is text. Search and the menus never affect each other.
- **Centred (`inline`).** The box grows from 104px to the free space beside it, less 24px.
- **Simple and Tiles, desktop (`bar`, from 1024px).** The closed button is the same as the other bar actions (122px: 20 padding, 28px icon, 8 gap, label, 20 padding). It grows to 280px: in Simple the row grows toward the logo and Menu and Log in move left; in Tiles it grows toward the centred logo.
- **Simple and Tiles, below 1024px.** There is no room beside the bar items, so the open field covers the whole bar (white, blue underline), with a close button (20px close icon, 44px target) at the right. Mobile closed state is icon only, as before.
- **One border.** Navy 1px when open, blue and slightly thicker on focus, no separate focus ring.

## 1g. Centred header (desktop only so far)

Component `CentredHeader` (`src/components/CentredHeader/`), props in `types.ts`. Variants `?ia=audience-centred` and `?ia=problem-led-centred`. From 1024px; below that the simple header is shown until tablet and mobile are designed.

- **Bar.** Row 1 (60px): logo centred, 1px divider under it. Row 2 (72px): Search at the left, level 1 items centred (16px medium, 32px apart), Log in at the right as the orange primary button (48px high, white label and user icon). Nothing wraps; content never wider than 1200px.
- **`utilities="with-logo"`** (problem-led, seven topics): Search and Log in move up beside the centred logo, and the topics get the full 1200px on row 2 (56px, 28px apart).
- **Opening.** Click only. Hover shows dark red text, never opens. One panel at a time, Esc closes and returns focus, moving focus out closes, the page dims behind. The open item is dark red.
- **Panel.** Full width, 48px top padding. Three columns of 260px (40px gap): each child of the item is a 20px medium heading, its children are 16px links (14px type token). Groups fill the shortest column in IA order. If no child has children, the children are shown as a two-column list of links instead of headings.
- **Right module (300px).** A featured card (image, title, summary, link) in every panel except the faults and outages item, where a navy module takes half of the content width (the item's links take the other half, one column below 1200px). It has two blocks of the same type (22px heading, 16px copy, 44px number): the fault line ("Power out or a safety emergency?", 13 23 51 as a `tel:` link, then the Report a fault online button) and, under a divider, "Is anyone injured or in danger?", "Call emergency now" and 000 (a `tel:` link), so a customer needs one click. There is no separate Outages item in the bar.
- **Search.** The Search button morphs into a field in place (200ms): the box grows from the button width (104px) to the free space beside the items (about 245px audience-led, about 520px beside the logo in problem-led), less 24px gap, with one border (navy, blue and slightly thicker on focus, no separate focus ring); the label fades out and the placeholder "Search" fades in. Focus goes to the field. Enter submits (`GET` to the search page, `q`), Esc puts the button back and returns focus, leaving an empty field puts it back. Search and the menus work independently: using Search never opens or closes a menu. The design-system input node is laid out differently, so this is a free interpretation.
- **Fixed height.** `minHeight` is sized to the tallest panel so the menu never changes height: audience 33.5rem (536px), problem-led 32.5rem (520px). Re-measure when the IA changes.

## 2. Accessibility

- Menu triggers are `<button>` elements with `aria-expanded` and `aria-controls`.
- Closed panels are `inert`, so they cannot be tabbed into or read out.
- Each panel sits directly after its trigger in the page, so Tab moves from a
  trigger straight into its open panel.
- The audience switcher marks the current audience with `aria-current`.
- Decorative icons and the featured photo have empty `alt` text.
- Visible focus ring on every interactive element.
- Target: WCAG 2.2 AA. Automated checks cover part of this; a manual audit is
  still needed.

## 3. Fonts

Beausite Classic (Light, Regular, Medium, Semibold, Bold) is loaded from
`src/assets/fonts/`. The client holds the licence. Only Regular and Semibold are
used by the design so far.

## 4. Acceptance checks

To be written alongside each state, as plain pass/fail statements QA can tick
through, and as automated tests where practical.

## 5. Assumptions for the CMS team to confirm

- Which level 1 items are audiences, and which are shared across audiences.
- Nesting depth, and where deeper levels appear.
- Whether the featured card is per menu item or global.
- Whether panel descriptions will exist.
