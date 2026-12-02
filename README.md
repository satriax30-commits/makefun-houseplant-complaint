# The Houseplant's Complaint, One Line

[![make.fun](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/satriax30-commits/makefun-houseplant-complaint/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/satriax30-commits/makefun-houseplant-complaint/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

A make.fun bounty entry: the single text message a houseplant sends its owner after a week without water, 140 characters or fewer, 20 words or fewer.

## The entry

> Day seven. My third leaf fell at noon, the soil cracked, and the landlord just cut off YOUR water.

(98 characters, 19 words — the plant escalates instead of begging: it reports the owner to the landlord, and the landlord cuts off the owner's water too, so the owner now shares the plant's thirst. Three beats, twist in the last clause, strongest word — "water" — at the end.)

## How to run

```sh
~/workspace/makefun/node22/bin/node main.ts
```

Node 22, stdlib only. The program writes the line to `/output/entry.txt` (override the directory with the `OUTPUT_DIR` environment variable for local testing). It is fully deterministic — no time, no randomness, no network — so repeated runs produce byte-identical output.

## Gate check

`/output/entry.txt` must be UTF-8 text of 1–140 characters, not only whitespace, one line, at most 20 words. The program itself enforces this before writing: it counts code points and words and throws if the line is outside the gate.
