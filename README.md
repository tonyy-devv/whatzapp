# 1on1

A messaging-app UI prototype (dark theme) built with **Next.js 14 (App Router) + TypeScript**. Ready to host on Vercel.

## Screens & workflow
- **Chats** — chat list with glassy search + filter pills, unread badges, read-ticks, drafts
- **1-on-1 conversation** — slide-in transition, doodle wallpaper, link previews, sending messages (with a simulated reply + read receipts)
- **Contact info** — groups in common, actions, block/report
- **Calls** — recent list with missed (red) and outgoing calls
- **Updates** — status strip + channels
- **Communities** — empty state
- **You** — profile / settings

All contacts use generated gradient avatars (no real photos). Edit everything in `lib/data.ts`.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset is auto-detected as **Next.js** — no config needed. Click **Deploy**.

Or from the CLI:
```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

## Project structure
```
app/
  globals.css      # all styling (design tokens + components)
  layout.tsx       # root layout + viewport/meta
  page.tsx         # renders <App/>
components/
  App.tsx          # the whole app (state, screens, overlays)
  icons.tsx        # SVG icon set (tab bar, actions)
lib/
  data.ts          # contacts, chats, threads, calls, channels
```
