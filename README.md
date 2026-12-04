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
| `src/fixtures/` | Sample data shaped like the props the CMS would supply |
| `docs/SPEC.md` | Behaviour spec: states, interactions, keyboard, breakpoints |

## Design principles

- **Plain CSS and custom properties.** No CSS framework or animation library, so
  styles and transitions can be copied into any stack.
- **Small, readable React.** No state or routing libraries.
- **Respects reduced motion.** Durations drop to zero under
  `prefers-reduced-motion`.

## Publishing

Pushes to `main` build the site and publish it to GitHub Pages. The one-off
setting is Settings > Pages > Source: "GitHub Actions".
