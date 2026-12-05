# Security policy

## Report a vulnerability

Report a suspected vulnerability in allowlist-lib privately, never in a public
issue, pull request, discussion or wave. That covers a way to make the library
build a wrong allowlist from honest input, and anything that leaks a key.

- GitHub's private vulnerability reporting: open
  [Report a vulnerability](https://github.com/6529-Collections/allowlist-lib/security/advisories/new),
  or go to the repository's **Security** tab and select **Report a
  vulnerability**. Only you and the repository's maintainers see the report
  until they publish an advisory.
- If the form does not open, send a direct message to the owner,
  `@punk6529`, on 6529.io.

Include what a maintainer needs to reproduce and assess the problem:

- the package version;
- what an attacker can do, and what they need first;
- steps or a test that shows it.

Test against your own accounts, wallets and data only. Never send a real API
key, token, seed phrase or password in a report.

## Supported versions

Security fixes go to the `main` branch.
