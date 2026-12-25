# Launch kit

## 1. Deploy (Cloudflare Pages)

**Rowplix lives on the `rowplix` branch. `main` holds a different project: never merge `rowplix` into it.**

1. Push `rowplix` and wait for CI to pass (CI runs on pushes to this branch).
2. Cloudflare dashboard → Workers & Pages → create a Pages project from the GitHub repository.
3. Build command `pnpm build`, output directory `out`, **production branch `rowplix`** (change the default `main`).
4. Environment variable `NODE_VERSION=22`. Optional: `NEXT_PUBLIC_CF_BEACON_TOKEN` for analytics.
5. Add the custom domain `rowplix.mdxtora.com` and wait for SSL.
6. On the live site: import a file, watch the Network tab, reload offline, open every guide.
7. Check that `hello@mdxtora.com` receives mail.

## 2. Launch posts (drafts)

Post only after the site is live. Read each community's self-promotion rules first. Say that you
built it. Do not ask friends to upvote.

### Hacker News

**Title:** Show HN: Rowplix – clean and compare CSV/Excel files without uploading them

I built this because the files that need cleaning (customer lists, HR exports, accounts) are often
the ones you should not upload. Everything runs in the browser; the CSP only allows the site's own
origin, and you can check the Network tab. It does preview-then-apply cleaning with undo, compares
two files by key column, and saves steps as a recipe to run on next month's file.

Limits: memory-bound (tested with 100,000 rows × 20 columns, refuses files above 250 MB), no
spreadsheet formulas, and only Chromium browsers are tested so far.

I would like to hear where it breaks on your files. https://rowplix.mdxtora.com

### Reddit

**Title:** I made a free tool that cleans and compares CSV/Excel files in the browser, without uploading

I kept running into files with personal data that I did not want to put into an online tool. This
one processes them locally. It is free, with no account.

It is new and I am looking for honest feedback: what did you try to do, and where did you get stuck?
https://rowplix.mdxtora.com

### Product Hunt

**Tagline:** Clean and compare files without uploading them

**Description:** A free browser workspace for CSV, Excel and JSON files. Preview every change, undo
any step, compare versions by key, and reuse cleaning steps. Your file contents stay on your device.

## 3. Feedback from 5–10 users

Find people in accounts, HR or sales operations. Ask them to use a file of their own (you do not see
it) or the sample file. Watch; do not help unless they are stuck for two minutes.

Tasks: import → fix one problem → compare two versions → export.

| # | Role | Finished alone? | Where they got stuck | What they expected | Would use again? |
| - | ---- | --------------- | -------------------- | ------------------ | ---------------- |
| 1 |      |                 |                      |                    |                  |
| 2 |      |                 |                      |                    |                  |
| 3 |      |                 |                      |                    |                  |
| 4 |      |                 |                      |                    |                  |
| 5 |      |                 |                      |                    |                  |

Ask at the end: What do you use for this today? What was missing? Would you pay, and how much?

Build a feature when two or more people hit the same problem.
