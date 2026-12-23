<!-- pairrun -->
## pairrun · ⛔ 3 regressions · ⚠️ 1 warning · ❔ 4 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | home · open | Database | 0× | 40× · 14 ms | `select count(*) as '_count$_all' from (select 'main'.'workspace_chats'.'id' from 'main'.'workspace_chats' where 'main … hread_id' = ? limit ? offset ?) as 'sub'` · during `GET /api/workspace/workspace-1/threads` | N+1 queries (SQLite) |
| ⛔ | workspace · open | Database | 0× | 40× · 12 ms | `select count(*) as '_count$_all' from (select 'main'.'workspace_chats'.'id' from 'main'.'workspace_chats' where 'main … hread_id' = ? limit ? offset ?) as 'sub'` | N+1 queries (SQLite) |
| ⛔ | thread · open | Database | 0× | 40× · 13 ms | `select count(*) as '_count$_all' from (select 'main'.'workspace_chats'.'id' from 'main'.'workspace_chats' where 'main … hread_id' = ? limit ? offset ?) as 'sub'` | N+1 queries (SQLite) |
| ⚠️ | home | Server CPU | 87 ms | 110 ms | +28% (+24 ms) (+16% … +49%) | Slower |
| ❔ | workspace | LCP | 536 ms | 546 ms | +3% (+16 ms) (−2% … +6%) | Inconclusive |
| ❔ | workspace | TTFB | 2 ms | 2 ms | +3% (±0 ms) (−4% … +14%) | Inconclusive |
| ❔ | workspace | Server CPU | 111 ms | 145 ms | +27% (+30 ms) (+11% … +69%) | Inconclusive |
| ❔ | thread | LCP | 510 ms | 538 ms | +3% (+17 ms) (−1% … +7%) | Inconclusive |

📍 **home · open** · N+1 queries (SQLite) `select count(*) as '_count$_all' from (select 'main'.'workspace_chats'.'id' from 'main'.'workspace_chats' where 'main'.'workspace_chats'.'thread_id' = ? limit …` → `server/endpoints/workspaceThreads.js:79` *(likely)*
📍 **workspace · open** · N+1 queries (SQLite) `select count(*) as '_count$_all' from (select 'main'.'workspace_chats'.'id' from 'main'.'workspace_chats' where 'main'.'workspace_chats'.'thread_id' = ? limit …` → `server/endpoints/workspaceThreads.js:79` *(likely)*
📍 **thread · open** · N+1 queries (SQLite) `select count(*) as '_count$_all' from (select 'main'.'workspace_chats'.'id' from 'main'.'workspace_chats' where 'main'.'workspace_chats'.'thread_id' = ? limit …` → `server/endpoints/workspaceThreads.js:79` *(likely)*

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | home | CLS | −0.003 (−0.022 … +0.002) | 0.021 |
| ✅ | home | FCP | +2% (+4 ms) (−1% … +5%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−7% … +11%) | 18.0% |
| ✅ | home | Main-thread CPU | +1% (+3 ms) (−1% … +3%) | 5.0% |
| ✅ | home | Requests in all | 46, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 63 → 103 (see the table above) | +5 queries or +20% in a step, in every run |
| ✅ | workspace | CLS | ±0.000 (−0.002 … +0.002) | 0.020 |
| ✅ | workspace | FCP | ±0% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | workspace | Main-thread CPU | −1% (−2 ms) (−3% … +3%) | 5.0% |
| ✅ | workspace | Requests in all | 57, unchanged (every run) | any change in every run |
| ✅ | workspace | Queries in all | 74 → 114 (see the table above) | +5 queries or +20% in a step, in every run |
| ✅ | thread | CLS | ±0.000 (−0.002 … +0.001) | 0.020 |
| ✅ | thread | FCP | +2% (+8 ms) (−1% … +5%) | 10.0% |
| ✅ | thread | TTFB | ±0% (±0 ms) (−10% … +7%) | 14.2% |
| ✅ | thread | Main-thread CPU | +1% (+5 ms) (−4% … +4%) | 5.1% |
| ✅ | thread | Server CPU | +19% (+20 ms) (−3% … +26%) | 32.8% |
| ✅ | thread | Requests in all | 58, unchanged (every run) | any change in every run |
| ✅ | thread | Queries in all | 77 → 117 (see the table above) | +5 queries or +20% in a step, in every run |
| ✅ | thread | Server calls in all | 1, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- home · open: base `diagnostics/home-base-126.step-1.png`, PR `diagnostics/home-pr-127.step-1.png`
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: a blocking regression found, so more pairs could only add detail), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `80c880ff833fa5740f2ac64079f1b2b7dd41129e` at merge base `80c880f`; PR: `18941d4cb5eec3ae1875f0f22ae05c0b5456df46` at `18941d4`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries and outgoing calls from OpenTelemetry (pairrun's Node preload).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 8 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
