<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 25 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | workspace | Server CPU | 115 ms | 110 ms | +13% (+14 ms) (−7% … +48%) | Inconclusive |
| ❔ | thread | Server CPU | 112 ms | 120 ms | +12% (+14 ms) (+6% … +41%) | Inconclusive |

ℹ️ FCP in "home" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "home" fell with run order on base only (τ −0.63), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−3 ms) (−4% … +2%) | 5.0% |
| ✅ | home | CLS | −0.020 (−0.026 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+6 ms) (−1% … +5%) | 10.0% |
| ✅ | home | TTFB | +7% (±0 ms) (−2% … +14%) | 15.0% |
| ✅ | home | Main-thread CPU | −1% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | +6% (+5 ms) (±0% … +14%) | 22.5% |
| ✅ | home | Requests in all | 46, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 63, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | workspace | LCP | −1% (−7 ms) (−4% … +2%) | 5.4% |
| ✅ | workspace | CLS | +0.001 (±0.000 … +0.003) | 0.020 |
| ✅ | workspace | FCP | −1% (−3 ms) (−6% … +3%) | 10.0% |
| ✅ | workspace | TTFB | −5% (±0 ms) (−17% … +6%) | 19.3% |
| ✅ | workspace | Main-thread CPU | ±0% (−2 ms) (−4% … +2%) | 5.3% |
| ✅ | workspace | Requests in all | 57, unchanged (every run) | any change in every run |
| ✅ | workspace | Queries in all | 74, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | thread | LCP | ±0% (−2 ms) (−3% … +4%) | 5.0% |
| ✅ | thread | CLS | −0.002 (−0.010 … +0.001) | 0.020 |
| ✅ | thread | FCP | +2% (+7 ms) (−1% … +4%) | 10.0% |
| ✅ | thread | TTFB | −5% (±0 ms) (−11% … ±0%) | 10.0% |
| ✅ | thread | Main-thread CPU | ±0% (±0 ms) (−4% … +4%) | 5.7% |
| ✅ | thread | Requests in all | 58, unchanged (every run) | any change in every run |
| ✅ | thread | Queries in all | 77, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | thread | Server calls in all | 1, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
Base: `80c880ff833fa5740f2ac64079f1b2b7dd41129e` at merge base `80c880f`; PR: `80c880ff833fa5740f2ac64079f1b2b7dd41129e` at `80c880f`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries and outgoing calls from OpenTelemetry (pairrun's Node preload).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 8 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
