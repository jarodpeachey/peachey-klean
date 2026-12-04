# The Home Edit — The Adulting Club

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
| Tab names (Wife / Husband) | `src/data/people.js` |
| Colours, fonts, both themes | `src/index.css` (top of file) |
| Home page | `src/pages/HomePage.jsx` |
| Person to-do page | `src/pages/PersonPage.jsx` |
| Section order (weekly → every day → today) | `buildSections` in `src/lib/schedule.js` |
| localStorage state | `src/context/AppState.jsx` |

## CSV format

```csv
person,section,task
wife,Everyday,Make the bed
husband,Monday,Vacuum living room
both,Friday,Take out the trash
wife,Week 1,Wash bed sheets
```

- **person**: `wife`, `husband`, or `both`
- **section**: `Everyday`, `Monday` to `Friday`, or `Week 1` to `Week 4`

To change the built-in schedule, replace `src/data/schedule.csv` and rebuild. To change it on one phone only, use **Import CSV** on the Home page.
That override is saved on that phone, and *Reset* removes it.

## How resets work

- Every day and weekday tasks clear at midnight.
- The weekly project clears on Monday. The four weekly projects rotate Week 1 → 4 → 1.
  Use the "This week is…" chips on Home to line the rotation up with your calendar.
