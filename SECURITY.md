# Security model

## Supported branch

Security fixes target the current `main` branch.

## Report a vulnerability

Do not open a public issue containing credentials, personal data, or an exploitable proof of concept. Contact the repository owner privately through the public GitHub profile.

## Trust boundaries

- Browser code may use only the Supabase project URL and publishable key.
- A service-role key belongs only in a protected server environment.
- Supabase row-level security is the final authorization layer for browser-originated database requests.
- Email confirmation proves control of an email address; it does not establish professional credentials, community approval, or an admin role.
- Admin operations should execute through a trusted server or Supabase Edge Function and maintain an audit trail.

## Before accepting real users

- Review every migration and policy in your own Supabase project.
- Turn on email confirmation and configure exact redirect URLs.
- Configure a verified transactional sender and monitor bounces and complaints.
- Add abuse reporting, moderation roles, retention rules, privacy terms, and account deletion.
- Load-test any bulk invitation job with a small controlled batch first.
