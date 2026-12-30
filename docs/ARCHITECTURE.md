# Architecture

## 1. Data flow

```
ERP / CRM exports  ─►  Python bots (scheduled)  ─►  Excel trackers (formulas)
                                                        │
                                                        ▼  publish step (Python)
                                               JSON data hub (cloud drive folder)
                                                        │
                                                        ▼
                                Apps Script web app  (SSO · roles · filter · logs · cache)
                                                        │
                                                        ▼
                                Browser app  (pages · search · Ask · charts · offline)
```

| Stage | What happens | Why |
|---|---|---|
| **Extract** | Bots download the day's billing, outstanding, stock and visit exports on a schedule. | No manual downloads. |
| **Calculate** | Exports are pasted *as they are* into Excel trackers; formulas do every calculation (MTD, growth vs last year, ageing buckets, coverage…). | The business already trusts these formulas — numbers match the mailed reports 1:1. |
| **Publish** | After each report run, a small publisher reads the calculated tracker and writes one compact JSON file per report (KPIs, tables, maps, per-customer lines). | Fast to load, easy to audit, no database to run. |
| **Serve** | The web app reads the JSON, filters it for the signed-in user's role and area, caches it for a few minutes and returns only what that user may see. | Security and speed. |
| **Present** | A single-page app renders cards, tables, maps and charts, answers questions and keeps an offline copy. | One link for everything. |

## 2. Refresh

- Overdue data: checked every 10 minutes; republished only when a newer export exists.
- Report data: republished automatically at the end of each report run.
- Library pages (report pictures, raw files): read live from the drive folder.

## 3. Role model

| Role | Sees |
|---|---|
| Admin / Leadership | Everything, raw downloads |
| Zonal head | All report pages; customer-level data of own zone |
| State head | All report pages; customer-level data of own regions |
| Manager / Executive | Customer-level data of own regions only; own + team scorecards |

Roles, zones and regions live in a control sheet maintained by the admin (cached 10 minutes).

## 4. Search & Ask

- An index of customers, people, regions, depots, items, reports and pages is built in the browser from the data the user is allowed to see.
- **Ask** parses plain-English questions with intent rules (stock, overdue, inactive, scorecards, customer, person…) and answers from the same in-memory data — nothing is sent to an external service.
- Anything not understood falls back to "here is what I found" buttons.

## 5. Offline-first

1. Every read goes through one `call(fn)` wrapper.
2. With offline mode on, each successful response is also written to **IndexedDB**.
3. If the network fails, the wrapper serves the last saved copy and shows a grey "Offline — data saved on …" bar.
4. "Download offline file" packs the page plus the saved data into **one HTML file** that opens with no internet.
5. Unticking offline mode deletes the copy from the device.

## 6. Performance

- Server-side cache per JSON file (minutes), per-user role cache.
- Large per-customer detail split into 32 shards by customer code, loaded only when needed.
- Excel export library loaded on demand, only when the user clicks *Excel*.
- CSS animations respect `prefers-reduced-motion`.
