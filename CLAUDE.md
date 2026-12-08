<!-- personal-config v0.8.0 · 2026-10-16 · config f7e092e9 · standard v2.1.0 · adapted -->
# lore

Lore is a group movie recommender for a Letterboxd friend group. A Python pipeline in `lore/`
(state in `data/movies.db`) builds one JSON payload, and an Expo app in `app/` reads it.
`SCOPING.md` is the design. `README.md` is the runbook. `app/README.md` covers the app.

## Commands

```bash
uv run pytest           # pipeline tests, from the repository root
bun run test            # app tests (vitest)
bun run typecheck       # tsc --noEmit
bun run lint            # expo lint
uv run lore all         # the full pipeline: pull, import, sync, enrich, score, build, publish
```

Supabase migrations are in `supabase/migrations`. `~/Developer/zach-short/library/supabase.md`
says how to apply one.

## Rules

- Read `HANDOFF.md` first for what is true, and `PASSOFF.md` for what is next. Both are not in git.
- Commit and push your own work when it is done. Stage the files you changed by name. Never run
  `git add -A` or `git add .`.
