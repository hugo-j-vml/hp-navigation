# Reference page content

A static snapshot of the Horizon Power homepage, captured in a browser on
4 December 2026 ("Save page as, complete"), with the header, scripts and
tracking removed. It exists only so the header prototypes can be judged in
context. It is not part of the header spec and is not meant to be reused.

Changes from the capture:

- Scripts, iframes and the site header removed. Links are inert.
- Images resized to at most 1600px wide and recompressed.
- Fonts point at the Beausite files in `src/assets/fonts`.
- Textured backgrounds were not in the capture, so the quick-links band and
  the footer use plain colours (#790B03 and #001E3C).
- The hero carousel is frozen on the slide that was showing. The carousels'
  pixel sizes from the capture are dropped so they follow the screen width.
- The quick links (Pay your bill, and so on) become chevron rows under 768px,
  and card photos use a narrow crop there, copying the live site. Both are
  CSS overrides in `index.html`, because the capture was taken at desktop
  width. Tablet follows the site's own CSS and has not been compared with the
  live tablet layout.
