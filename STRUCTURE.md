# Gossipe: folder structure (web / PWA)

Stack: React + Vite + TypeScript, Tailwind, react-router, TanStack Query, supabase-js, vite-plugin-pwa.

```
gossipe/
├─ README.md                      (step 5)
├─ .env.example                   VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_TMDB_API_KEY
├─ index.html                     Noto Sans Bengali font, theme-color
├─ vite.config.ts                 PWA manifest + service worker (offline title cache)
├─ supabase/
│  ├─ migrations/
│  │  ├─ 0001_schema.sql          tables, indexes, triggers, home_feed()
│  │  └─ 0002_rls.sql             RLS, admin functions, storage buckets
│  └─ functions/
│     └─ tmdb-sync/               Edge Function: fetch TMDB -> cache in `titles`
├─ public/                        icons, logo (original Gossipe mark)
└─ src/
   ├─ main.tsx, App.tsx           router + bottom tabs (Home, Search, Watchlist, Profile)
   ├─ lib/                        supabase.ts, tmdb.ts, i18n.ts, queryClient.ts
   ├─ i18n/                       bn.json, en.json
   ├─ hooks/                      useAuth, useTitle, useWatchlist, useFeed ...
   ├─ components/                 Poster (lazy), Skeleton, StarRating (half-step),
   │                              ReviewCard (spoiler blur), ReportButton, TabBar
   ├─ pages/
   │  ├─ auth/                    PhoneOtp, GoogleButton, ProfileSetup
   │  ├─ Home.tsx                 feed of people you follow
   │  ├─ Search.tsx               Bangla + English, filters
   │  ├─ Title.tsx                poster, cast, trailer, rating, reviews, where to watch
   │  ├─ Watchlist.tsx            want / watching / watched
   │  ├─ Profile.tsx              own + other users, follow button
   │  ├─ SubmitTitle.tsx          missing-title form
   │  ├─ About.tsx                TMDB attribution
   │  └─ admin/                   ReportsQueue, SubmissionsQueue
   └─ styles/                     theme.css (dark, warm accent)
```

Phase 2 folders (added later): `pages/clubs`, `pages/lists`, push notification worker, recommendations function.
