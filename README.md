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
| `src/components/Header/` | The header component, its styles and its props types |
| `src/styles/tokens.css` | Every colour, spacing, timing and easing value in one place |
| `src/fixtures/ia/` | The three IA trees as typed data (generated, see below) |
| `docs/ia/` | The source IA spreadsheets (CSV) |
| `scripts/build-ia.mjs` | Converts the spreadsheets into the fixtures |
| `docs/SPEC.md` | Behaviour spec: states, interactions, keyboard, breakpoints |

## Information architecture (IA) variants

The prototype can show three IA trees: the current production IA (control) and
two variants (audience-led and problem-led). Use the dropdown at the top of the
page, or link straight to one with `?ia=control`, `?ia=audience` or
`?ia=problem-led`.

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
