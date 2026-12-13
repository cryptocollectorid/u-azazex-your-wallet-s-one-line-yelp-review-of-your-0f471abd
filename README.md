# Your Wallet's One-Line Yelp Review of Your Spending

[![make.fun bounty](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![Rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/cryptocollectorid/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![Reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/cryptocollectorid/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

A tired wallet rates the person who owns it, in one line:

> ★★☆☆☆ Would not hold money again: woken at 2:13 a.m. for a 'life-changing' LED strip, billed since spring for a meditation app never opened, enrolled in round-ups I never signed. I'm empty.

Character count: 189 of the 199 allowed (counted by code points, so each star counts as one character).

## Run

Requires Node.js 22 or newer. No dependencies — standard library only.

```sh
node main.ts
# or
npm start
```

The program validates the line (single line, non-empty, at most 199 characters, no URL, no control characters, opens with a star rating), prints it to stdout, writes it (plus a trailing newline) to `/output/entry.txt` — falling back to `./output/entry.txt` when `/output` is not writable — and verifies the file by reading it back.

## License

MIT — see [LICENSE](LICENSE).
