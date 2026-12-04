# Peachey Klean

A cleaning to-do app for two people that you can add to your phone's home screen. React + Vite, with no backend.
Check-offs are saved in the phone's `localStorage`.

## Run it

```bash
npm install
npm run dev        # opens on your network too, so you can try it on your phone over Wi-Fi
npm run build      # outputs dist/, a static site you can host anywhere
```

## Put it on your phone

1. Host `dist/` on any static HTTPS host (Netlify drop, Vercel, GitHub Pages, Cloudflare Pages).
2. Open the URL on your phone:
   - **iPhone (Safari):** Share → *Add to Home Screen*
   - **Android (Chrome):** ⋮ → *Add to Home screen* / *Install app*

Each phone keeps its own check-offs.

## Where things live

| What | File |
| --- | --- |
| Built-in (hardcoded) schedule | `src/data/schedule.csv` |
| Names and themes (Alexandria / Jarod) | `src/data/people.js` |
| Colours, fonts, both themes | `src/index.css` (top of file) |
| Home page | `src/pages/HomePage.jsx` |
| Person to-do page | `src/pages/PersonPage.jsx` |
| Day names, colours, time goals, deep-clean themes | `src/data/days.js` |
| Section order (deep clean → every day → today) | `buildSections` in `src/lib/schedule.js` |
| localStorage state | `src/context/AppState.jsx` |

## CSV format

```csv
person,section,task
alexandria,Everyday,Make the bed
jarod,Monday,Vacuum living room
both,Friday,Take out the trash
alexandria,Week 1,Wash bed sheets
```

- **person**: `alexandria`, `jarod`, or `both` (`wife` / `husband` also work)
- **section**: `Everyday`, `Monday` to `Sunday`, or `Week 1` to `Week 4` (the monthly deep clean)

To change the built-in schedule, replace `src/data/schedule.csv` and rebuild. To change it on one phone only, use **Import CSV** on the Home page.
That override is saved on that phone, and *Reset* removes it.

## How resets work

- Every day and weekday tasks clear at midnight.
- The monthly deep clean follows the calendar: the week containing the 1st Saturday of the month gets Week 1 (Kitchen), the 2nd Saturday Week 2, and so on.
  It stays pinned all week (Mon–Sun), so big jobs can move to another day. Its check-offs clear on Monday.
  A week with a 5th Saturday has no deep clean and is free for catching up.

## Changing the logo / app icon

The logo files live in `public/brand/` (peach and sage, icon and full logo). The app icon is currently sage. To switch to peach:
`cp public/brand/icon-peach.svg public/icon.svg && npm run icons`

1. Replace `public/icon.svg` with your logo. Make it square, with the mark inside the middle ~80% so phones don't clip the corners.
2. Run `npm run icons` to regenerate the PNGs phones use (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`).
3. Commit and push. Phones that already added the app may need it removed and re-added to show the new icon.
