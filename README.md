# HP Navigation Prototype

A React prototype of a redesigned site navigation. It exists to show how the
design should look and behave, so a delivery team can build it from a clear
spec. It is a reference implementation, not production code.

## Run it

You need [Node.js](https://nodejs.org) 22 (see `.nvmrc`).

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

Other commands:

```bash
npm run build      # type-check and build to dist/
npm run lint       # lint the source
npm run preview    # serve the built site locally
```

## Where things live

| Path | What it is |
|---|---|
| `public/reference/home/` | Static snapshot of the live homepage, shown under the headers for context |
| `src/components/AudienceHeader/` | The audience-led header design (from Figma) |
| `src/components/Header/` | Plain placeholder header for IAs that have no design yet |
| `src/styles/tokens.css` | Every colour, spacing, type, timing and easing value in one place |
| `src/assets/` | Fonts (Beausite Classic), logo, icons and the sample photo |
| `src/fixtures/ia/` | The three IA trees as typed data (generated, see below) |
| `docs/ia/` | The source IA spreadsheets (CSV) |
| `scripts/build-ia.mjs` | Converts the spreadsheets into the fixtures |
| `docs/SPEC.md` | Behaviour spec: states, interactions, keyboard, breakpoints |

## Documentation

- `docs/SPEC.md`: how each header looks and behaves, with assumptions
- `docs/DECISIONS.md`: why it is built this way
- `docs/STATUS.md`: what is built, what is next, open questions, and how to rebuild generated content

## Information architecture (IA) variants

The prototype can show three IA trees: the current production IA (control) and
two variants (audience-led and problem-led). Use the dropdown at the top of the
page, or link straight to one with `?ia=control`, `?ia=audience` or
`?ia=problem-led`.

Each IA gets its own header design. The control IA uses `ControlHeader`, a rebuild of the current production header (desktop only so far). The audience-led IA uses the
`AudienceHeader` (desktop, tablet and mobile layouts, chosen by screen width); the others use a plain placeholder until their designs arrive.

The source of truth is the CSVs in `docs/ia/`. Each column is one level of the
hierarchy (column A is level 1, column B is level 2, and so on) and each row
holds one label. After editing a spreadsheet, regenerate the fixtures:

```bash
npm run ia
```

The script tidies stray whitespace, reports how deep each tree goes, and
generates placeholder URLs from the labels. Real URLs are not in the
spreadsheets yet.

## Design principles

- **Plain CSS and custom properties.** No CSS framework or animation library, so
  styles and transitions can be copied into any stack.
- **Small, readable React.** No state or routing libraries.
- **Respects reduced motion.** Durations drop to zero under
  `prefers-reduced-motion`.

## Publishing

Pushes to `main` build the site and publish it to GitHub Pages. The one-off
setting is Settings > Pages > Source: "GitHub Actions".
