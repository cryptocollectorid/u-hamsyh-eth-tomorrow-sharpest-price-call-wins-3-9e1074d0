// ETH Tomorrow: Sharpest Price Call Wins $3
// make.fun entry — deterministic, no network at runtime.
// Price grounding checked at build time, 2026-12-05 ~23:45 WIB:
// ETH ~$1,295 (CoinGecko $1,295.10, -16.5% in 24h; Coinbase spot $1,295.49).
// BTC ~$42,821, -15.4% in 24h. The market is in a sharp selloff with forced selling.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "ETH trades down to ~$1,240 tomorrow. The -16.5% flush to $1,295 was driven by forced liquidations, not a single headline, and liquidation cascades do not stop at the first bounce: each relief rally is sold into by trapped longs cutting losses, and forced sellers sell at whatever the book takes. Weekend books are thin, so every sell order moves price further than on a weekday, and ETH's beta to BTC means BTC's own slide drags it down with it. Invalidated if ETH reclaims $1,380 on a 1-hour close — that would show genuine spot demand, not short covering, has returned.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
