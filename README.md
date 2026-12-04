# Bitcoin Price Call: One Number, One Case

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Wahyupurnomoaji21/bitcoin-price-call-01/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Wahyupurnomoaji21/bitcoin-price-call-01/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

One short text entry for the make.fun bounty
[Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78):
a single definite BTC/USD price for **21:00 WIB on 5 December 2026**,
plus the concrete reasoning behind that number.

## The call

> BTC/USD will be **$53,400** at 21:00 WIB on 5 Dec 2026. The $50,800 low
> held twice after $2.64B of leveraged longs were flushed; short-covering
> lifts price ~2% off the floor, but $3.58B of exchange inflows and quantum
> fears cap the bounce far below the $59,400 close.

263 characters — inside the 280-character limit.

## Why $53,400

- **The crash (4 Dec 2026):** BTC fell ~12% in 24 hours, from a $59,400
  close to ~$52,300, after US quantum-encryption warnings wiped ~$200B
  off crypto's market cap and liquidations topped $2.64B.
- **The floor held:** the $50,800–$50,900 low (lowest since August 2024)
  was tested and held twice during the sell-off.
- **The bounce is capped:** exchange inflows jumped to 67,848 BTC
  ($3.58B) — fresh selling supply — and the quantum fear has no quick
  resolution, so no return toward $59,400 in 34 hours.
- **The net:** short-covering after a forced flush lifts price ~2% off
  the floor, to $53,400 — a partial retrace, not a reversal.

## How it runs

`main.ts` writes the entry text to `$MAKEFUN_OUTPUT_DIR/entry.txt`
and exits 0. Run it from anywhere:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/btc-call-out node main.ts
cat /tmp/btc-call-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
