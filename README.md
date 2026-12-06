# Secret Santa

A small family Secret Santa site. Next.js on Vercel, with Supabase as the database.

- **Organizer page** (`/admin/<admin code>`): add people, set "don't pair with" rules, share each person's personal link, draw names.
- **Personal page** (`/p/<personal code>`): each person writes their wishlist once (it locks after sending) and, after the draw, sees who they got plus that person's wishlist.

The draw runs inside the database, and the organizer page never shows matches, so the organizer can play too.

## Deploy

Import this repo in Vercel (Add New → Project). No settings or environment variables are needed: the Supabase URL and publishable key are in `lib/api.js` and are safe to be public, because every table is locked and access goes only through the database functions, which check the code in the link.

To point at another Supabase project, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_KEY` in Vercel. The schema is the `secret_santa_schema` migration in the `secret-santa` Supabase project.

## Email templates

- `scripts/invite_mail.py`: the invite email (subject "Amico Segreto", preview "Ven al intercambio!"). The button is a table cell with its own background color so its text stays readable in Gmail, Outlook and dark mode, with the plain link underneath as a fallback.
- `scripts/build_mail.py`: the email each person gets after the draw: their person's cut-out card (rendered from `/tarjeta/<slug>`), that person's wishlist, and gift ideas from official stores.
