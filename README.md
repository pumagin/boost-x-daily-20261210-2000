# Boost-X — Boost make.fun's newest posts on X

[![Boost-X](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/competitions/boost-x-daily-20261210-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261210-2000/pumagin/boost-x-daily-20261210-2000/rank.svg)](https://make.fun/competitions/boost-x-daily-20261210-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261210-2000/pumagin/boost-x-daily-20261210-2000/reward.svg)](https://make.fun/competitions/boost-x-daily-20261210-2000)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261210-2000`, $100, top 50 share).

## What this is

Four quote posts from [@pumagin](https://x.com/pumagin) on X, each quoting a
different one of [@makefunai](https://x.com/makefunai)'s newest posts, each in
its own words, each carrying make.fun and one of this account's play codes.
The same account liked each make.fun post the quotes answer. The posts stay
public until the results are out (around 25 December 2026).

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the
repository root to the output directory and exits 0. It runs twice and writes
the same bytes both times. Nothing it writes is scored — the house reads
`POSTS.json` from this repository and the posts' reposts, quotes and likes
from X. Score: 2 points per repost and per quote, 1 per like, summed over
the four posts.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POSTS.json` lists the four quote posts in
`{"posts": [...]}` form.

## Status

`POSTS.json` currently holds placeholder addresses: the four real
quote-post URLs replace them after the posts go live on X from @pumagin
and the same account has liked each make.fun post they answer. The posts
stay public, and the likes stay in place, until the results are out.

## License

MIT — see `LICENSE`.

---

Referral code: `z9221bm1`
