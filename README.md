# OpenGuild — Community Learning Network Starter

An open-source foundation for a focused professional community: searchable programs, member profiles, saved opportunities, community posts, and a production-oriented Supabase schema.

The public demo runs entirely on neutral sample data. You can clone it, rename the niche, replace the content, and have a convincing prototype running in a day. When you need real accounts and persistence, apply the included Supabase migration.

## What is included

- Interactive program catalog with filters and saved items
- Community feed and member directory
- Responsive, accessible landing and product demo
- Local demo mode with no accounts or database required
- Supabase schema for profiles, programs, saves, posts, comments, and reactions
- Row-level security policies that keep user-owned writes scoped to the signed-in user
- One-day implementation guide and production-readiness checklist
- MIT license for commercial and personal use

## Quick start

Requirements: Node.js 22.13 or newer.

```bash
git clone https://github.com/adamporsborg/community-learning-network-starter.git
cd community-learning-network-starter
npm install
npm run dev
```

Open `http://localhost:3000`. The starter works immediately in demo mode.

## Make it yours

1. Replace the OpenGuild name and copy in `app/starter-experience.tsx`.
2. Change the design tokens in `app/globals.css`.
3. Replace the sample programs, posts, and members.
4. Follow [`docs/ONE-DAY-LAUNCH.md`](docs/ONE-DAY-LAUNCH.md) for a focused implementation sequence.
5. Follow [`docs/SUPABASE-SETUP.md`](docs/SUPABASE-SETUP.md) when you need production accounts and persisted data.

## Production architecture

The starter intentionally separates the public demo from production infrastructure:

```text
Public pages and catalog
        |
        +-- Demo mode: local sample data, no login
        |
        +-- Production mode: Supabase Auth + Postgres + RLS
                                      |
                                      +-- Verified transactional email provider
```

The schema is in [`supabase/migrations/0001_open_guild.sql`](supabase/migrations/0001_open_guild.sql). Copy `.env.example` to `.env.local` only after creating your own Supabase project.

## Important production rules

- Never expose a Supabase service-role key in browser code.
- Keep row-level security enabled on every exposed table.
- Configure exact production redirect URLs before inviting users.
- Use a verified custom SMTP/transactional email provider before a launch involving dozens or hundreds of signups.
- Queue and retry bulk invitations; do not fire a hundred requests at once.
- Provide clear pending, confirmed, expired-link, and duplicate-email states.
- Add moderation, privacy, retention, and terms appropriate to your community before accepting real member content.

See [`SECURITY.md`](SECURITY.md) for the security model and [`docs/PRODUCTION-CHECKLIST.md`](docs/PRODUCTION-CHECKLIST.md) before launch.

## Commands

```bash
npm run dev      # local development
npm run build    # production build
npm test         # build plus rendered-output checks
npm run lint     # lint the project
```

## Scope

This repository is a generic starter, not a copy of a client product. It contains no production credentials, user records, client branding, proprietary content, or production database identifiers.

## License

MIT. Build on it, customize it, and ship it. Attribution is appreciated but not required.
