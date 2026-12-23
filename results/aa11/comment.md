<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 25 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | home | Server CPU | 67 ms | 70 ms | +5% (+3 ms) (−1% … +57%) | Inconclusive |
| ❔ | workspace | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−1% … +11%) | Inconclusive |

ℹ️ TTFB in "thread" fell with run order on base only (τ −0.41), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.020 … +0.002) | 0.020 |
| ✅ | home | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−7% … +7%) | 10.5% |
| ✅ | home | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Requests in all | 46, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 63, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | workspace | LCP | −2% (−8 ms) (−4% … ±0%) | 5.0% |
| ✅ | workspace | CLS | ±0.000 (−0.003 … ±0.000) | 0.020 |
| ✅ | workspace | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | workspace | Main-thread CPU | −1% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | workspace | Server CPU | −3% (−2 ms) (−34% … +3%) | 35.1% |
| ✅ | workspace | Requests in all | 57, unchanged (every run) | any change in every run |
| ✅ | workspace | Queries in all | 74, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | thread | LCP | ±0% (±0 ms) (−3% … +3%) | 5.0% |
| ✅ | thread | CLS | ±0.000 (−0.002 … +0.009) | 0.020 |
| ✅ | thread | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | thread | TTFB | −4% (±0 ms) (−10% … +6%) | 15.3% |
| ✅ | thread | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | thread | Server CPU | −1% (−1 ms) (−6% … +4%) | 35.4% |
| ✅ | thread | Requests in all | 58, unchanged (every run) | any change in every run |
| ✅ | thread | Queries in all | 77, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | thread | Server calls in all | 1, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

30 pairs (checked at 20 and 30: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
Base: `80c880ff833fa5740f2ac64079f1b2b7dd41129e` at merge base `80c880f`; PR: `80c880ff833fa5740f2ac64079f1b2b7dd41129e` at `80c880f`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries and outgoing calls from OpenTelemetry (pairrun's Node preload).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 9 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
