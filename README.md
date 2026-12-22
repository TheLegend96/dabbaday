<p align="center">
  <img src="docs/showcase/hero-banner.png" alt="DabbaDay — Meals that fit real life showcase" width="100%" />
</p>

<h1 align="center">DabbaDay</h1>

<p align="center">
  <strong>Meals that fit real life.</strong><br />
  Product design case study and interactive web prototype for a flexible prepaid home-style meal subscription.
</p>

<p align="center">
  <a href="https://dabbaday.vercel.app"><strong>Try Live Prototype</strong></a>
  &nbsp;·&nbsp;
  <a href="deck/DabbaDay-Case-Study.pdf"><strong>View 12-Slide Case Study (PDF)</strong></a>
  &nbsp;·&nbsp;
  <a href="deck/index.html"><strong>Interactive Web Deck</strong></a>
</p>

---

## About the Case Study

Prepaid meal subscriptions remove daily cooking effort, yet often depend on customers remembering to skip unwanted meals before a strict **9 PM previous-day cutoff**. When workdays shift unexpectedly, forgotten cutoffs lead to unwanted deliveries, wasted food, and confusion over whether skipped meals were credited properly.

**DabbaDay** reframes meal management around calm defaults rather than cancellation buttons:

- **Tomorrow-first clarity:** Keeps today's incoming delivery separate from tomorrow's lunch and dinner, with neutral **Manage** controls and a quiet cutoff clock.
- **Reversible control before 9 PM:** Opens a focused sheet to **Keep as planned**, swap to a lighter comfort bowl (*Moong Dal Khichdi*), or **Skip this meal**—dimming skipped imagery, offering instant undo, and rolling skipped meal balance forward.
- **Dual planning horizons:** Pairs focused single-day edits (**Day**) with a full-week status view (**Week**), early day confirmation from Home, and multi-day **Going away?** pauses.
- **Transparent cycle-end credits:** Explains active meal balance, eligible pre-9 PM skips, post-cutoff requests, and exact subscription end-date extensions inside **Meals details**.
- **Personalization without chores:** Stores diet, spice level, roti preference, kitchen notes, door-hook instructions, and an opt-in **7:30 PM WhatsApp check-in** inside **Profile**.

---

## Responsive Web & Mobile Experience

Built mobile-first at `375px` for comfortable one-handed thumb flows, with deliberate responsive layouts adapting across desktop web (`1440px`).

<p align="center">
  <img src="docs/showcase/responsive-web-view.png" alt="DabbaDay responsive web view on 1440px desktop and 375px mobile" width="100%" />
</p>

---

## End-to-End Flows

### 1 · Meal Change, Skip Feedback & Balance Update

<p align="center">
  <img src="docs/showcase/change-flow-strip.png" alt="Meal management flow showing 9 PM cutoff badge, dimmed skip state, coin flip to 19 Meals, and confirmation" width="100%" />
</p>

### 2 · Multi-Horizon Planning & Cycle-End Credit Trust

<p align="center">
  <img src="docs/showcase/planning-and-trust.png" alt="My Meals Day view, Week view, Going away multi-day pause, and Meals details credit ledger" width="100%" />
</p>

---

## Mobile & Web Screen Gallery

| View | Capture | Flow Purpose |
| :--- | :--- | :--- |
| **Home (Mobile · 375px)** | [mobile-home.png](docs/screenshots/mobile-home.png) | Live delivery card, tomorrow's meals, weekly preview & liquid-glass nav |
| **Home (Desktop Web · 1440px)** | [web-desktop-home.png](docs/screenshots/web-desktop-home.png) | Responsive multi-column layout with full-week cards |
| **Live Delivery Tracker** | [mobile-tracker.png](docs/screenshots/mobile-tracker.png) | Preparing → Out for delivery → Delivered steps & door-hook note |
| **My Meals · Day** | [mobile-meals-day.png](docs/screenshots/mobile-meals-day.png) | Single-date lunch & dinner inspection with Going away? ingress |
| **My Meals · Week (Mobile)** | [mobile-meals-week.png](docs/screenshots/mobile-meals-week.png) | Grouped daily statuses with closed and 9 PM deadline markers |
| **My Meals · Week (Desktop)** | [web-desktop-meals-week.png](docs/screenshots/web-desktop-meals-week.png) | Multi-column weekly scan across desktop viewports |
| **Advance Day Check-in** | [mobile-advance-day.png](docs/screenshots/mobile-advance-day.png) | Early confirmation for upcoming Mon–Fri meals from Home |
| **Meal Sheet (9 PM Cutoff)** | [mobile-manage-keep.png](docs/screenshots/mobile-manage-keep.png) | Progressive Keep, Swap, or Skip sheet with inline cutoff visibility |
| **Skip Preview (Dimmed)** | [mobile-manage-skip.png](docs/screenshots/mobile-manage-skip.png) | Grayscale hero dimming + optional skip context chips |
| **Skip Confirmation & Roll-up** | [mobile-skip-success.png](docs/screenshots/mobile-skip-success.png) | Green tick → yellow coin balance increment (`18 → 19 Meals`) + Undo |
| **Going Away? Pause** | [mobile-pause.png](docs/screenshots/mobile-pause.png) | Date presets & batch pause credit preview (`+6 credits`) |
| **Meals Details** | [mobile-meals-details.png](docs/screenshots/mobile-meals-details.png) | Cycle-end extension bar, filterable credit ledger & Help/Support |
| **Profile** | [mobile-profile.png](docs/screenshots/mobile-profile.png) | Plan balance card, kitchen defaults, delivery address & WhatsApp nudge |

---

## Repository Structure

```text
├── src/                  # React + TypeScript interactive web prototype
├── public/images/        # Dish & delivery photography
├── deck/                 # 12-slide DabbaDay case study (HTML deck + PDF)
└── docs/
    ├── showcase/         # Hero, responsive & flow showcase compositions
    └── screenshots/      # Mobile (375px) & desktop web (1440px) captures
```

## Run Locally

```bash
npm install
npm run dev
```

*(Uses local sample state for interactive prototype walkthroughs; live demo at https://dabbaday.vercel.app)*
