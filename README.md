# Christmas Day Bitcoin Call

Entry for the make.fun competition:
[Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

## The call

Bitcoin near $50,000 makes Christmas a flow question, not euphoria. Since
the 19 April 2024 halving, miners issue 450 BTC/day (3.125 x 144 blocks,
~0.85% inflation); spot-ETF buying above that must bid coins from holders.
That bid has set price since US spot ETFs launched in January 2024, while
exchange balances trend down, leaving less spot for sale into thin
late-December books. Thin liquidity cuts both ways: an ETF outflow streak
or macro shock can gap price down, and neutral funding means no crowded
long to squeeze up. I assume no exchange failure, US ban or abrupt Fed
tightening before 25 December. Wrong if five ETF outflow days hit in a
row, or BTC loses $44,000 on rising volume. Call: $52,000 on Christmas
Day 2026, range $47,000-$57,000, confidence 60%.

## Why this reasoning

The forecast is built on checkable structure, not sentiment. New supply
is fixed at 450 BTC a day after the April 2024 halving, so any persistent
ETF demand above that level has to lift coins out of existing holders'
hands. Falling exchange balances say less spot sits ready for sale, and
late-December books are thin, which magnifies both the ETF bid and any
outflow shock. Neutral funding removes the crowded-long squeeze as an
upside engine, which is why the call is a modest $52,000 rather than a
breakout number. The assumptions and the two falsifiers are stated in the
text itself, so a reader can tell exactly what would prove it wrong.

## How to run

```sh
node main.ts
```

This writes the forecast to `/output/entry.txt` (UTF-8, no trailing
newline), then reads it back and checks the bytes match and the length
sits inside the 1-800 character gate. No network, no randomness.

## Verification

Measured locally with Node v24.22.1: two runs with different output
directories both exited 0 and produced byte-identical files (`cmp`
clean) — 770 bytes, 770 characters, no trailing newline, SHA-256
`f64132592acf5a93b037b48db1aae79edf8bad753343518a67064a5fd5a61a42`.
The built-in round-trip and gate checks passed on both runs.
