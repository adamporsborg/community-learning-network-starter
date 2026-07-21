# Supabase setup

## 1. Create a project

Create a new Supabase project owned by the organization that will operate the community. Do not reuse another client’s project or credentials.

## 2. Apply the migration

Open the Supabase SQL editor, review `supabase/migrations/0001_open_guild.sql`, and run it in the new project. Confirm that row-level security is enabled on every public table.

## 3. Configure the application

Copy `.env.example` to `.env.local` and add the project URL and publishable key. Never expose the service-role key in a `NEXT_PUBLIC_*` variable.

## 4. Configure Auth

- Add the local and production site URLs to the Auth redirect allowlist.
- Require email confirmation for public signup.
- Customize confirmation, invitation, password reset, and email-change templates.
- Keep error messages actionable without revealing whether a private account exists.

## 5. Configure production email

The built-in provider is suitable for development, not a high-volume launch. Connect a transactional provider using a verified sending domain. Publish the provider’s required SPF and DKIM records, add DMARC deliberately, and test delivery at several major inbox providers.

## 6. Bulk invitation behavior

- Store one job row per intended recipient with a stable idempotency key.
- Normalize emails before duplicate checks.
- Process a small batch with bounded concurrency.
- Retry transient errors with exponential backoff and jitter.
- Treat already-confirmed and already-pending addresses as successful, explainable outcomes—not fatal batch errors.
- Rate-limit resend actions per user, email, IP, and project.
- Never resend to confirmed users.

## 7. Verify

Test pending, confirmed, expired-link, duplicate-email, bounce, and rate-limited resend cases before a real campaign.
