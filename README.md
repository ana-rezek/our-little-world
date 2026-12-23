# Our Little World

A responsive shared-life dashboard for two partners, with a special corner for Loki. The app keeps the existing memories, private notes and plans, and adds shopping, expenses, a calendar, and cat care.

## Preview

Open `index.html` directly for a quick demo, or serve this folder locally:

```sh
python3 -m http.server 8000
```

Visit `http://localhost:8000`. Choose **Vstopi kot Ana** or **Vstopi kot Luka** to explore realistic demo data. Demo mode is deliberately local to the current browser and does not sync accounts or devices. Demo changes are stored in `localStorage`; clearing browser data removes them.

The site remains static and deployable through the included GitHub Pages workflow. The Supabase JavaScript client and Google Fonts are optional network resources; the demo remains usable if they cannot load.

## Installable app

The site includes a web app manifest, Loki app icons, and a service worker for its static app shell. On GitHub Pages, open `https://ana-rezek.github.io/our-little-world/` in a supported browser and use its install/add-to-home-screen option. On iOS, use Safari's **Share → Add to Home Screen**. The app launches in standalone mode; its shell can load offline after the first visit.

Only the app shell and static assets are cached. Supabase requests, authentication tokens, private user data, and API responses are never cached by the service worker. Service workers require HTTPS (or localhost); they are not available when opening the HTML file directly.

## Supabase setup

1. Create a Supabase project.
2. In the Supabase SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql).
3. Copy the project URL and **publishable/anon key** into `supabase-config.js`. These values are intended to be public in a browser app. Never use a service-role or secret key in this file.
4. In Supabase Authentication, configure the site URL and redirect URLs for local preview and your GitHub Pages URL. Disable email confirmation during a private test, or complete the email confirmation flow for production.
5. In Storage, keep the `memories` bucket private. The SQL script creates it and adds household-scoped policies.
6. Publish the site. The first account creates a household and shares the generated invite code; the second account signs up separately and joins with that code.

With valid credentials, the login screen enables email/password sign-up and sign-in. Both users must join the same household to see the same shared data. Cloud writes are protected by Row Level Security, and memory photos use a private Storage bucket with signed URLs. Realtime updates refresh the shared dashboard while both users have it open.

If credentials or the Supabase client are unavailable, the app offers demo mode only and labels it as local. No data is presented as synchronized.

## Included features

- Practical home dashboard with upcoming events, memories, shopping, monthly expenses, shared plans, and Loki's animated corner with his scratching post.
- Shared photo memories, albums, favourites and timeline; the special Loki album.
- Loki inventory, low-stock indicators, health and treatment records.
- Shared categorized shopping list with quantities, attribution and purchase status.
- Expense tracking with equal or custom percentage splits and monthly category totals.
- Shared calendar for events, birthdays, appointments and treatments.
- Edit and delete controls for shared memories, shopping, expenses, calendar events, Loki's care records, plans and notes; deleting a cloud memory also removes its photo from Supabase Storage.
- Quick Add for memories, events, shopping and expenses.
- Preserved legacy “open when…” notes and shared plans, accessible from Home.
