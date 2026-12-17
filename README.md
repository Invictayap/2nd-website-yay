# 2nd-website-yay — Pixel Room

A one-page, interactive personal site. A pixel rose burns away to reveal a cozy
pastel room; clicking the six objects in the room opens panels about me. Built
as a learning project with **Next.js (App Router) + React + TypeScript +
Tailwind CSS v4**.

> **All text lives in [`data/content.ts`](data/content.ts).** Replace the
> placeholders there — you never need to touch a component to change copy.

## Scripts

| Command                | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Start the dev server at http://localhost:3000  |
| `npm run build`        | Production build                               |
| `npm start`            | Serve the production build                     |
| `npm run lint`         | ESLint (`eslint-config-next`)                  |
| `npm run typecheck`    | Generate Next route types, then `tsc --noEmit` |
| `npm test`             | Vitest + Testing Library (single run)          |
| `npm run test:watch`   | Vitest in watch mode                           |
| `npm run format`       | Prettier write                                 |
| `npm run format:check` | Prettier check (used by CI)                    |

## Editing your content

Open [`data/content.ts`](data/content.ts). Everything marked `TODO(content)` is
a placeholder for you:

- **About** — name, tagline, emoji avatar, bio paragraphs
- **Skills** — groups of `{ name, level }`; `level` is 1–5 (shown as pips)
- **Hobbies** — icon, label, note
- **Games & ranks** — icon, name, rank label, `tier` (controls badge colour),
  optional note. Ranks are updated by hand.
- **Q&A** — add or remove cards freely; the panel grows with the list
- **Contact** — `mailto:` or `https://` links; web links open in a new tab
- **Footer / hints** — the small text around the room

`tests/content.test.ts` validates the shape of this file (levels 1–5, known
tiers, valid link schemes, at least four Q&As). If you break the shape while
editing, the test tells you exactly what is wrong.

## How the site works

1. **Intro** (`components/intro/RoseIntro.tsx`) — once per browser session, a
   pixel rose pops in, burns from the stem upward and fades into the room.
   Click or press any key to skip. Skipped entirely for visitors with
   `prefers-reduced-motion: reduce`. The timeline math is pure and lives in
   `lib/burn.ts`.
2. **Room** (`components/scene/`) — a 64 × 36 pixel grid drawn as SVG. The
   backdrop (`RoomBackdrop.tsx`) draws wall, string lights, baseboard, floor
   and rug. Each clickable object is a labelled `<button>` hotspot placed over
   the grid and rendered from a text pixel map in `sprites.ts`.
3. **Mobile** — below the `md` breakpoint the room is decorative and
   `MobileSectionRow.tsx` shows the same six sections as pixel buttons.
4. **Panels** (`components/panels/PanelHost.tsx`) — one modal at a time over
   the dimmed room. Closes via ✕, `Esc` or clicking the backdrop. The room
   stays mounted underneath; no navigation or page reload.

## Project structure

```
app/
  layout.tsx            fonts (Press Start 2P + Nunito), metadata
  page.tsx              server component -> <HomeExperience />
  globals.css           Tailwind v4 theme, pixel shadows, keyframes
components/
  HomeExperience.tsx    client shell: intro + header + room + panels
  intro/RoseIntro.tsx   canvas rose burn animation
  scene/
    RoomScene.tsx       room box + hotspot buttons
    RoomBackdrop.tsx    wall, lights, floor, rug
    MobileSectionRow.tsx  phone button row (md and below)
    sprites.ts          every pixel map (room objects, rug, rose)
    palette.ts          shared pixel palette
  panels/               PanelHost + one component per panel
  ui/                   PixelButton, PixelSprite (pixel map -> SVG runs)
data/
  content.ts            ALL copy — edit this
lib/
  burn.ts               pure burn timeline + flame colour maths
  sections.ts           section metadata + hotspot placements on the grid
  types.ts              domain types for content and sections
  hooks/
    usePanel.ts         which panel is open
    useIntroSession.ts  once-per-session + reduced-motion logic
tests/                  Vitest + Testing Library suites and setup
.github/workflows/ci.yml  lint · typecheck · test · build
```

### Conventions worth knowing

- **Sprites are data, not images.** A sprite is `{ rows: string[], palette }`
  where each character is one pixel and `.` is transparent. `PixelSprite`
  merges horizontal runs of the same colour into `<rect>` elements, so a whole
  room is a modest amount of SVG. To tweak an object, edit its map in
  `sprites.ts`; if you change its size, update its placement in
  `lib/sections.ts` too (a test enforces they match).
- **Content is typed.** Components receive slices of `SiteContent` as props;
  `PanelHost` is the only place that wires `data/content.ts` to panels.
- **State lives in small hooks.** `usePanel` owns the open panel,
  `useIntroSession` owns the intro lifecycle. Components stay presentational.
- **Pixel UI vs readable copy.** Pixel font (Press Start 2P) is reserved for
  headings, buttons and labels; paragraphs use Nunito for comfortable reading.
- **Tailwind v4 theme tokens** are declared in `app/globals.css` under
  `@theme` (`bg-cream`, `text-plum`, `shadow-pixel`, `font-pixel`, …). Custom
  keyframes (object bob, panel pop, twinkle) live in the same file.

## Tests

- `sprites.test.ts` — every pixel map is rectangular, uses known palette
  characters, and each object matches its hotspot placement on the grid
- `burn.test.ts` — ignition order (bottom → top), timings, flame colours, easing
- `useIntroSession.test.tsx` — first visit, once per session, reduced motion,
  storage failures, SSR-safe initial phase
- `HomeExperience.test.tsx` — integration: intro hand-off, hotspots, every
  panel, close via ✕ / `Esc` / backdrop, single-panel rule, Q&A reveal,
  contact links, mobile button row
- `content.test.ts` — guards for the hand-edited content file

## Deploying

The GitHub repo is `Invictayap/2nd-website-yay`. To deploy on Vercel:

1. Go to <https://vercel.com/new> and import `Invictayap/2nd-website-yay`.
2. Keep the defaults (framework: Next.js, build `next build`, install `npm ci`).
3. Every push to `main` redeploys automatically.

No environment variables, backend or database are needed.
