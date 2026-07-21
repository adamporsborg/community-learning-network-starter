# Production checklist

## Ownership and recovery

- Organization owns the hosting, domain, Supabase, and email-provider accounts.
- Source is pushed to a repository controlled by the organization.
- Database migrations and environment-variable names are documented.
- A tested backup and restore procedure exists.

## Authentication and email

- Production URLs and redirect allowlists are exact.
- Confirmation, invite, recovery, and email-change templates are branded and tested.
- Sending domain has verified SPF and DKIM; DMARC policy is reviewed.
- Bounce and complaint monitoring is enabled.
- Resend actions and bulk jobs are rate-limited and retry-safe.

## User experience

- Pending signup explains where the email was sent and when resend becomes available.
- Confirmed accounts go to sign-in or the intended onboarding step.
- Expired links offer a new confirmation without creating a second account.
- Duplicate emails go to sign-in or password recovery.
- Admins can see delivery/confirmation status without exposing tokens.

## Data and community safety

- Row-level security tests cover every role and table.
- Admin privileges are not stored in user-editable metadata.
- Reporting, moderation, deletion, retention, privacy, and terms are defined.
- Logs avoid confirmation tokens, passwords, service keys, and unnecessary personal data.

## Rollout

- Pilot batch succeeds across several inbox providers.
- Larger batches use bounded concurrency, idempotency keys, backoff, and a dead-letter/review state.
- An operator can pause sending and safely resume without duplicates.
