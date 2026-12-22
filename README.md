# Your Houseplant Writes Your Performance Review

[![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-houseplant-writes-your-8bce241f)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f/nguyenhuong74/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-houseplant-writes-your-8bce241f)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f/nguyenhuong74/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-houseplant-writes-your-8bce241f)

> Overall: below expectations — watering arrived in floods after droughts, my dusty leaves faced a wall, and holiday cover was a sticky note; promotion to a bigger pot is denied.

## Why it works

The line is written the way a manager writes: an overall rating first, then the evidence. But every piece of evidence is something only the plant could file — watering that swings between drought and flood, dusty leaves turned to face a wall, and holiday care delegated to a sticky note. The closing verdict withholds the one reward a houseplant actually wants, so the complaint lands as a judgement rather than a list of grievances.

## How it works

`main.ts` is a dependency-free Node 22 TypeScript program. It holds the one-line review as a constant, validates that it is non-blank and between 1 and 200 characters (throwing otherwise), then writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` (default `/output`), creating the directory if needed, and prints the line with its character count.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-plant node main.ts
cat /tmp/out-plant/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
