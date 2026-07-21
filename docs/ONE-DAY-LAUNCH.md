# One-day launch guide

The goal is a useful, credible first version—not a fully automated marketplace.

## Hour 1: define the niche

Write one sentence: “This community helps **[specific people]** discover **[specific programs/resources]** and learn from **[specific peers]**.” Remove features that do not serve that sentence.

## Hours 2–3: brand and content

- Replace the OpenGuild name, headline, colors, and sample content.
- Add 12–20 real catalog entries that you are allowed to publish.
- Add community guidelines, a contact path, and a plain-language privacy notice.

## Hours 4–5: choose demo or production mode

For a pitch, pilot, or portfolio piece, keep demo mode. For real accounts, create a new Supabase project, apply the migration, configure Auth, and connect your own environment variables.

## Hours 6–7: verify core states

- Anonymous visitor can search the catalog.
- New member understands that email confirmation is required.
- Pending member knows to check spam and how long to wait before resending.
- Expired link routes to a safe resend path.
- Duplicate email routes to sign-in or password recovery instead of creating another account.
- Confirmed member can create and delete only their own content.
- Non-admin members cannot modify programs or moderation data.

## Hour 8: deploy a controlled pilot

Invite 5–10 known testers first. Watch authentication errors, confirmation delivery, mobile layout, and moderation needs before opening a larger cohort.

## What to defer

Payments, recommendations, certificates, direct messaging, complex rankings, and organization-level permissions should wait until real users prove they matter.
