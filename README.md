# Boost X Daily — 2026-12-17 Entry

Entry for the Make.Fun Boost X daily bounty of 2026-12-17:
https://make.fun/bounty/boost-x-daily-20261217-2000

[![make.fun · boost-x-daily-20261217-2000](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/tatoolsobed/boost-x-daily-20261217-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/tatoolsobed/boost-x-daily-20261217-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)

make.fun referral code: `c2znqw98`

## Quote posts

- https://x.com/ChangchangL3/status/2133656082312745462
- https://x.com/ChangchangL3/status/2133656876386857370
- https://x.com/ChangchangL3/status/2133657547756462333
- https://x.com/ChangchangL3/status/2133658247118860656

## How it works

`main.ts` (Node 22+, only `node:fs` and `node:path`) reads `POSTS.json`
from the bot directory, checks that it holds 1–4 valid, distinct X post
addresses, and copies the file byte-for-byte into the output directory.
Any problem is reported on stderr with a `main.ts: ` prefix and exit
code 1.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to `.` and `MAKEFUN_OUTPUT_DIR` defaults to
`out` when the environment variables are not set.

## License

MIT — see [LICENSE](LICENSE).
