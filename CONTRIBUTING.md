# Contributing

This repository holds `@6529-collections/allowlist-lib`, the TypeScript
library that builds NFT allowlists.

Use Node.js 22 for local development to match the test workflow. The
separate package check verifies compatibility with Node.js 18 consumers.

## Reporting a bug

Report bugs, ideas and documentation problems as
[issues](https://github.com/6529-Collections/allowlist-lib/issues/new/choose).

- Search the open and closed issues first. If the bug is already there,
  add a thumbs-up, or a comment with details the issue lacks.
- Report one bug per issue.
- Report only bugs you have seen happen yourself. A report written with
  an AI tool is welcome when you have reproduced the bug and checked
  every step and detail in it. Do not file unverified findings from an
  AI or automated audit of the code, alone or in bulk.
- Do not post keys, tokens, seed phrases, private messages or other
  people's personal data.
- Report security problems privately, as [SECURITY.md](SECURITY.md)
  describes, never in a public issue.
- Not on GitHub? Post in the
  [6529 Tech Feedback wave](https://6529.io/waves/e933d8d6-0c78-4e8f-aa12-f67d8c11b4dc)
  on 6529.io.

## Pull requests from outside the team

For now, maintainers accept pull requests from outside the team only for
issues labelled
[`help wanted`](https://github.com/6529-Collections/allowlist-lib/labels/help%20wanted).

1. Comment on the issue to claim it before you start, and check that nobody
   else has claimed it.
2. Sign off every commit (see [Sign your work](#sign-your-work)).
3. Add or update tests that cover the change. Run `npm test` and
   `npm run test:package` before you push.

## Sign your work

This repository uses the
[Developer Certificate of Origin](https://developercertificate.org/) (DCO).
Signing off a commit states that you wrote it, or otherwise have the right to
submit it under the repository's license.

Check that Git has your name and email, then commit with `-s`, which adds a
`Signed-off-by:` line:

```bash
git config --get user.name
git config --get user.email
git commit -s -m "area: what changed"
```

Do not add a `Signed-off-by:` line for another person.
