<!-- pairrun -->
## pairrun · ✅ 27 passed

<details><summary>27 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −2% (−5 ms) (−6% … +1%) | 5.0% |
| ✅ | home | CLS | −0.003 (−0.023 … +0.002) | 0.021 |
| ✅ | home | FCP | −1% (−2 ms) (−5% … +2%) | 10.0% |
| ✅ | home | TTFB | −3% (±0 ms) (−14% … +4%) | 14.0% |
| ✅ | home | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | home | Server CPU | −7% (−6 ms) (−35% … +1%) | 40.2% |
| ✅ | home | Requests in all | 46, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 63, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | workspace | LCP | −3% (−16 ms) (−7% … ±0%) | 7.4% |
| ✅ | workspace | CLS | ±0.000 (−0.002 … +0.004) | 0.020 |
| ✅ | workspace | FCP | +1% (+4 ms) (−2% … +4%) | 10.0% |
| ✅ | workspace | TTFB | −6% (±0 ms) (−13% … +2%) | 20.0% |
| ✅ | workspace | Main-thread CPU | −4% (−19 ms) (−8% … −1%) | 6.9% |
| ✅ | workspace | Server CPU | −2% (−3 ms) (−30% … +30%) | 47.7% |
| ✅ | workspace | Requests in all | 57, unchanged (every run) | any change in every run |
| ✅ | workspace | Queries in all | 74, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | thread | LCP | ±0% (+2 ms) (−4% … +5%) | 5.9% |
| ✅ | thread | CLS | −0.002 (−0.015 … ±0.000) | 0.020 |
| ✅ | thread | FCP | −2% (−8 ms) (−4% … +2%) | 10.0% |
| ✅ | thread | TTFB | ±0% (±0 ms) (−10% … +7%) | 19.1% |
| ✅ | thread | Main-thread CPU | +1% (+4 ms) (−3% … +6%) | 6.0% |
| ✅ | thread | Server CPU | +3% (+3 ms) (−16% … +9%) | 29.1% |
| ✅ | thread | Requests in all | 58, unchanged (every run) | any change in every run |
| ✅ | thread | Queries in all | 77, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | thread | Server calls in all | 1, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `afa31224d0cb395b584d95a3ff84f4622edbd33e` at merge base `afa3122`; PR: `24641f367b6cc3db6f0bc76a57a52da2e99b1e68` at `24641f3`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries and outgoing calls from OpenTelemetry (pairrun's Node preload).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 8 min 41 s · raw samples: `result.json in the pairrun-results artifact`
</details>
