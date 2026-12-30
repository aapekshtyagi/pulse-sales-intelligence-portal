<div align="center">

<img src="assets/banner.png" alt="Pulse — role-based sales intelligence portal" width="100%">

<img src="assets/typing.svg" alt="15 report mails → 1 smart link · Ask your sales data in plain English · Works even when the network doesn't" width="820">

![Google Apps Script](https://img.shields.io/badge/Google_Apps_Script-Web_App-4285F4?logo=google&logoColor=white)
![Python](https://img.shields.io/badge/Python-Data_Pipeline-3776AB?logo=python&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-No_Framework-F7DF1E?logo=javascript&logoColor=black)
![Offline first](https://img.shields.io/badge/Offline-First-6A1B9A)
![Security](https://img.shields.io/badge/Access-SSO_+_Role_Based-2E7D32)
![Built with AI](https://img.shields.io/badge/Built_with-AI_assistance-FF6F00)
![Status](https://img.shields.io/badge/Status-Live_in_production-brightgreen)

**[See it in action](#-see-it-in-action) · [Why](#-why-it-exists) · [Features](#-features) · [Architecture](#-architecture) · [How I built it](#-how-i-built-it--one-person--ai) · [Security](#-security-by-design) · [Roadmap](#-roadmap)**

</div>

> [!NOTE]
> **This is a showcase repository.** It explains the idea, design and architecture of a portal I built and run for a ~100-person national sales team. Company details, business data and the production code are private. The code in `src/` is a **skeleton** that shows structure and patterns — not a ready-to-run app. All screenshots use **demo data**.

---

## 🎬 See it in action

<div align="center">
<img src="assets/demo.gif" alt="Pulse demo: home, search, Ask Pulse answer, Customer 360" width="760">
<br><sub>Home → search → ask in plain English → Customer 360 (demo data)</sub>
</div>

## 😩 Why it exists

<img src="assets/before_after.png" alt="Before: 15 mails, laptop, calls, no network. After: one link, ask, offline, role-based" width="100%">

A salesperson standing in front of a customer should not need to **open a laptop, dig through 15 mail attachments or call the office** to answer *"what's my outstanding?"* or *"is this item in stock?"*. Pulse puts every answer one tap away — and only the answers that person is allowed to see.

## ✨ Features

<img src="assets/features.png" alt="12 features of Pulse" width="100%">

<details>
<summary><b>Full feature list (click to expand)</b></summary>

| | Feature | Why it matters |
|---|---|---|
| 🔐 | **Google sign-in + role-based views** | Executive sees his area, a zonal head his zone, leadership everything — from one link. |
| 🏠 | **Smart home** | Health score, today's actions, celebrations, what changed in the last 36 h. |
| 📊 | **20+ live pages** | Sales, collections, overdue ageing, confirmations, stock, field visits, schemes, scorecards — auto-refreshed. |
| 🔎 | **Search anything** | One box for customers, people, regions, depots, items, reports and pages. |
| ✨ | **Ask Pulse** | Plain-English questions answered instantly *in the browser*, with read-aloud and voice input. |
| 🧾 | **Customer 360** | Sales vs last year, 12-month trend, product mix, overdue, last invoices — Excel in one click. |
| 📦 | **Stock finder** | Every item in every depot, plan coverage, nearest depot with stock. |
| 📴 | **Offline mode** | Data cached on the device, or one downloadable offline HTML file. |
| 📸 | **Field discipline** | Site-visit photo check-ins as a person × day heatmap. |
| 🎓 | **Training & AI videos** | Short explainer videos inside the portal. |
| 💬 | **Ideas wall** | Users share ideas, comment and report problems. |
| 📈 | **Usage insights** | Who uses what, top questions, most opened customers. |

</details>

| Home | Ask & search | Customer 360 |
|:---:|:---:|:---:|
| <img src="assets/screen_home.png" width="280"> | <img src="assets/screen_ask.png" width="280"> | <img src="assets/screen_360.png" width="280"> |

## 🏗 Architecture

<img src="assets/architecture.png" alt="ERP + CRM → Python bots → Excel trackers → JSON hub → web app → Pulse" width="100%">

```mermaid
flowchart LR
    A[ERP + CRM exports] -->|scheduled Python bots| B[Excel trackers<br/>trusted formulas]
    B -->|publish step| C[(JSON data hub)]
    C --> D[Apps Script web app<br/>SSO · roles · row filter · logs]
    D --> E[Browser app<br/>search · Ask · charts]
    E -->|IndexedDB| F[(Offline copy on device)]
```

**Five design decisions that made it work**

1. **Keep Excel as the calculation engine.** The business already trusted its tracker formulas — the pipeline only *publishes* their results, so numbers always match the reports people know.
2. **A JSON hub instead of a database.** One compact file per report: cheap, fast, auditable.
3. **Filter on the server.** The browser never receives rows a user may not see.
4. **No framework, no backend libraries.** Vanilla JS + CSS — tiny attack surface, instant load on mobile data.
5. **AI where it's safe.** "Ask Pulse" runs rule-based in the browser today; an LLM layer comes only on an approved enterprise AI service.

➡ Deep dive: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## 🤖 How I built it — one person + AI

I'm not a full-time developer — I work in sales MIS. Pulse was designed and shipped by me alone, using AI as a pair-programmer:

| Step | What happened |
|---|---|
| **Day 1** | First page live: overdue report for the whole team, role-based, behind Google sign-in. |
| **Day 2** | Every daily report published to the portal automatically; Customer 360; team scorecards. |
| **Day 3** | Search anything, Ask Pulse, stock finder, offline mode, training videos — live for ~100 users. |
| **Every day after** | Improvements straight from the ideas wall and usage logs. |

**What I learned:** the hard part isn't the code — it's knowing the business well enough to ask the right questions. AI made the code fast; domain knowledge made it useful.

## 🛡 Security by design

- Single sign-on with organisation accounts — no passwords to manage.
- **Allow-list of users** with role, zone and region; everyone else sees *Request access*.
- Row-level filtering on the server; raw downloads only for approved roles.
- Every view, search, question, download and mail is **logged**.
- Mail-out only to the organisation's domain, limited recipients.
- Credential-like and settings files are never listed or served.
- Offline copies carry a *do not forward* notice and are wiped with one click.

➡ Details: [docs/SECURITY.md](docs/SECURITY.md)

## 📈 Impact

| ~15 → 1 | ~100 users | 4 levels | 20+ pages | Seconds |
|:---:|:---:|:---:|:---:|:---:|
| report mails → one link | across the country | executive → leadership | auto-refreshed | to answer a customer |

## 🗺 Roadmap

- [x] Role-based portal, 20+ pages, search, Customer 360
- [x] Offline mode + downloadable offline file
- [x] Ask Pulse (rule-based, in-browser) with voice
- [ ] Data bots on an always-on server instead of a laptop
- [ ] Enterprise LLM for free-form Q&A in local languages
- [ ] Daily AI brief per role + early-warning scores (overdue risk, customers going inactive)
- [ ] AI reading of scanned confirmation letters

## ❓ FAQ

<details><summary><b>Can I use this code?</b></summary>
The repo is for viewing and learning only (see <a href="LICENSE">LICENSE</a>). The production code and data are private. Happy to discuss the approach — reach out.
</details>
<details><summary><b>Why Google Apps Script and not a "real" backend?</b></summary>
The organisation already lived in Google Workspace: single sign-on, Drive and Sheets came free, with no servers to run. For ~100 users it is fast, secure and zero-cost.
</details>
<details><summary><b>Is any data sent to an AI service?</b></summary>
No. "Ask Pulse" runs in the user's browser on data they are already allowed to see. Any future LLM will run only on an approved enterprise AI service.
</details>
<details><summary><b>How long did it take?</b></summary>
The first page went live on day 1 and the full portal on day 3, built by one person with AI assistance — then improved daily from user feedback.
</details>

## 📂 Repository layout

```
├── README.md
├── docs/
│   ├── ARCHITECTURE.md   # data flow, publish step, caching, offline design
│   ├── SECURITY.md       # access model and safeguards
│   └── FEATURES.md       # every page explained
├── src/                  # skeleton code - structure and patterns only
│   ├── Code.gs           # web-app entry, role guard, data endpoints
│   ├── offline-cache.js  # offline-first pattern (IndexedDB)
│   └── publish_hub.py    # tracker -> JSON hub publisher (outline)
└── assets/               # banner, demo GIF, diagrams, demo screenshots
```

---

<div align="center">

### ⭐ If this gave you an idea for your own team, star the repo — it helps others find it.

**Aapeksh Tyagi** · Sales MIS · automation & practical AI for business
<br>Also see my <a href="https://github.com/aapekshtyagi/Daily-Sales-Reports-Automation"><b>Daily Sales Reports Automation (RPA)</b></a> repo — the pipeline Pulse is built on.

<sub>© Aapeksh Tyagi. All rights reserved. For viewing and learning only — see <a href="LICENSE">LICENSE</a>. No company data, names or production code are included.</sub>

</div>
