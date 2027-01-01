# Plan before implementing

Any change must be planned before implementation. Present the plan to the human and wait for their approval before changing any code.

# Publishing goes through README.md

[README.md](README.md) is the runbook for getting a change onto the live site. Follow it, and remind the human of the steps in it whenever a change is about to be pushed, deployed or published.

Never edit anything inside `node_modules`, and stop the human if they are about to. CI builds from `package-lock.json` alone, so a hand-edited `node_modules` makes the local build pass while the deployed site breaks. This has already shipped a broken production site once.

A change to `md-reader` is not finished when it works locally. It must be committed and pushed in the `md-reader` repository first, then pinned here with `npm install github:frycz/md-reader`, then installed with `npm ci` so the local tree matches what CI will get. The updated `package-lock.json` has to be committed with the change.

After any `npm ci`, run `npm run clean` and stop any `astro preview` still holding port 9000 before judging the result. `npm ci` does not touch `dist/`, so the previous build survives it, and a leftover server keeps serving that build. Both will show the old behaviour and make a working fix look broken. Astro moves `astro preview` to the background when it detects an AI agent, so check `npx astro preview status` too, and pass `--ignore-lock` to keep a server in the foreground.

Before any push, check that the browser console is clean on a real article page under `npm run build && npm run serve`. The development server is not evidence: it does not use the same build, and the failures that reach production tend to show up only in the production one.

# Synced articles

Only `modular-agents-architecture.md` is synced from its source (`../composite-agents/modular-agent.md`) by `scripts/sync-articles.js`. Every other post in `content/blog/`, including the "State of AI Agents: End of 2026" series, is edited directly in this repository. Do not add those posts to the sync manifest, and do not edit their drafts in the notes repository to change the published post.

# No hacks against md-reader

`md-reader` (github:frycz/md-reader) is a dependency of this project. If a change would require hacking around md-reader (patching it, overriding its internals, monkey-patching its output, fighting its CSS or DOM, and so on), do not implement the hack. Stop and work with the human to figure out a new approach instead.
