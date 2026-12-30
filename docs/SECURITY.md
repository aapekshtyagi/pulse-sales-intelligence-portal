# Security model

| Area | Safeguard |
|---|---|
| Identity | Organisation Google accounts (SSO). No passwords stored. |
| Access | Allow-list control sheet: active flag, role, zone, regions. Others see *Request access* (rate-limited). |
| Data exposure | Filtering by role **on the server**; the browser never receives rows outside the user's area. |
| Downloads | Raw files only for roles with download rights; files with names like credential / token / password / settings are never listed. |
| Mail | Snapshot mails only to the organisation's domain, max 15 recipients, sender always copied. |
| Audit | Every view, search, question, download and mail is written to a usage log. |
| Offline | Offline copy and file show the user's name and a *do not forward* notice; one click removes the copy. |
| Code | No third-party libraries in the backend; front-end libraries only from a trusted CDN and only on demand. |
| AI | Today: rule-based, in the browser. Future LLM only on an organisation-approved enterprise AI service with logging and budget caps — never personal AI accounts. |

## Known risks and the plan

| Risk | Mitigation |
|---|---|
| Bots run on one laptop | Move to an always-on server with service accounts. |
| App runs under one owner account | Move to a shared drive + service account. |
| Single maintainer | Documentation, user guide, admin runbook. |
