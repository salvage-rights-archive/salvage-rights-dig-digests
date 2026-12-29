# Dig Digests: rules for every AI

This repository is public and live: the app reads these files within minutes of a push. Read `README.md` and `NOTICE.md`. The rules of
the app's `AGENTS.md` hold here too, above all "BattleTech content" and "Commits".

- Commit as the Salvage Rights Archive Team, with no AI trailer. No real names of private people, e-mail addresses or source files.
- A commit that went out under any other name, Claude's included, is fixed at once, whatever that takes (owner, 29 December 2026). This beats every
  other rule, the one against a forced push too: rewrite only that commit and those after it, check that the files are the same, push with `--force-with-lease`.
- Read a site's policies (terms, `robots.txt`, notices) before you take anything from it. If they forbid crawling, scraping or copying,
  take nothing directly and tell the owner. Nothing here may come from battletech.com unless archive.org holds a copy, and the entry then
  names that copy. The whole rule is in the app's `AGENTS.md`, "Before you take anything from a web site".
- Never put the text of a site that is still online here: a link and our own words only.
- Do not rename or remove a file, or change the shape of its `data`: old copies of the app still read it. A new shape needs a new
  `format` number.
- After a change run `node check.mjs --write`, then `node check.mjs`; it must report 0 problems.
- Push `main` to both hosts (`origin` and `gitlab`), then commit the new submodule pointer in the app. Never force a push.
- Commits before the history rewrite (d5c2dec or older) are never merged or pushed.
