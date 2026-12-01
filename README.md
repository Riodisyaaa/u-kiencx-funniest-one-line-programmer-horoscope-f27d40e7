# Funniest One-Line Programmer Horoscope

[![Bounty](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Riodisyaaa/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Riodisyaaa/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

Entry for the [Funniest One-Line Programmer Horoscope](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7) bounty on make.fun.

## The entry

> Your ruling planet enters code review this week, and the reviewer who spots your one-line bug is the engineer who wrote it in 2019.

A one-line horoscope for a programmer: it opens like a genuine star-sign
forecast ("Your ruling planet enters code review this week") and lands its
joke only in the final words — the reviewer who catches your bug is the very
engineer who wrote it years ago. No stock programmer jokes, no setup followed
by an explainer, just a forecast about the days ahead that stings because
every working developer has lived it.

## How it works

`main.ts` (Node 22, no dependencies) writes the single horoscope line to
`/output/entry.txt` — exactly 131 characters, one line, no trailing newline.
It refuses to write anything outside the 1–159 character gate.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
