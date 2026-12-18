# Conventions

## Guards (added after a mistake repeated)
- Do not skip tests to make a run pass unless the task asks for it.
- Report a test, build or fix as passing only after running it in the same task; quote the command and its result, and write "Not verified:" otherwise.
- Fix overflow, clipped text, overlap and low contrast that the browser check reports before calling UI work done.

## Design system (Cinematic Stage)
- Tokens live in `app/globals.css`: bg `#05070B`, ink `#F2F5FA`, heading `#EAF2FF`, accent `#2F8FFF`, font sans. `--radius: 14px` is the shared corner radius for buttons, work cards, inputs, media and admin cards.
- Under the fixed nav, section targets use `scroll-margin-top: 64px`, and `.contact` is `min-height: calc(100svh - 64px)`. This keeps `#contact` text below the fixed header on narrow screens; without it the browser check reports nav/content overlaps at 390px.
- Keep anchor jumps instant (`scroll-behavior: auto`): smooth scrolling leaves the fixed nav over content when the layout check samples the page.
- Work cards open the reel through an accessible button labelled `Watch <title> — <category>`; the reel viewer is a dialog with a visible "Now playing" label, a loading overlay and an error state with retry.
- `npx tsc --noEmit && npm run build` must pass with the dev server stopped (the dev server shares `.next` and the build fails otherwise).
