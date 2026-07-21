# Contributing

Issues and focused pull requests are welcome.

1. Fork the repository and create a feature branch.
2. Keep client names, credentials, live database identifiers, and private member data out of commits.
3. Run `npm test` and `npm run lint`.
4. Explain the user-facing change and any security or migration impact in the pull request.

For schema changes, preserve row-level security and include both forward migration SQL and a safe rollback note.
