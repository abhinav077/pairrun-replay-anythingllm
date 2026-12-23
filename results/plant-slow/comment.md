<!-- pairrun -->
## pairrun · ⛔ 2 regressions · ⚠️ 2 warnings · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | workspace | LCP | 406 ms | 536 ms | +32% (+130 ms) (+29% … +35%) | Regression |
| ⛔ | thread | LCP | 418 ms | 544 ms | +32% (+133 ms) (+28% … +35%) | Regression |
| ⚠️ | workspace | Main-thread CPU | 329 ms | 354 ms | +7% (+24 ms) (+6% … +9%) | Slower |
| ⚠️ | thread | Main-thread CPU | 333 ms | 355 ms | +8% (+26 ms) (+5% … +12%) | Slower |

🖼️ **workspace:** LCP element `div.py-4.px-4 > div.break-words > span.flex.flex-col > p` (the same on base)

🖼️ **thread:** LCP element `div.py-4.px-4 > div.break-words > span.flex.flex-col > p` (the same on base)

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −2% (−6 ms) (−5% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.022 … +0.002) | 0.020 |
| ✅ | home | FCP | −3% (−6 ms) (−7% … ±0%) | 10.0% |
| ✅ | home | TTFB | −5% (±0 ms) (−12% … +4%) | 11.5% |
| ✅ | home | Main-thread CPU | ±0% (−1 ms) (−3% … +2%) | 5.0% |
| ✅ | home | Server CPU | −7% (−5 ms) (−25% … ±0%) | 28.0% |
| ✅ | home | Requests in all | 46, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 63, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | workspace | CLS | +0.002 (±0.000 … +0.016) | 0.020 |
| ✅ | workspace | FCP | −1% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | workspace | TTFB | −8% (±0 ms) (−16% … ±0%) | 12.9% |
| ✅ | workspace | Server CPU | −5% (−4 ms) (−16% … +7%) | 30.8% |
| ✅ | workspace | Requests in all | 57, unchanged (every run) | any change in every run |
| ✅ | workspace | Queries in all | 74, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | thread | CLS | +0.002 (−0.002 … +0.017) | 0.020 |
| ✅ | thread | FCP | −2% (−6 ms) (−4% … +1%) | 10.0% |
| ✅ | thread | TTFB | −5% (±0 ms) (−14% … +4%) | 14.9% |
| ✅ | thread | Server CPU | −5% (−5 ms) (−27% … +3%) | 30.4% |
| ✅ | thread | Requests in all | 58, unchanged (every run) | any change in every run |
| ✅ | thread | Queries in all | 77, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | thread | Server calls in all | 1, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- workspace · open: base `diagnostics/workspace-base-130.step-1.png`, PR `diagnostics/workspace-pr-131.step-1.png`
- thread · open: base `diagnostics/thread-base-134.step-1.png`, PR `diagnostics/thread-pr-135.step-1.png`
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `80c880ff833fa5740f2ac64079f1b2b7dd41129e` at merge base `80c880f`; PR: `e9d1c9f8aa0fa60bcf81dce9c007d00715613c35` at `e9d1c9f`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries and outgoing calls from OpenTelemetry (pairrun's Node preload).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 8 min 49 s · raw samples: `result.json in the pairrun-results artifact`
</details>
