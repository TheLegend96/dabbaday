<img src="docs/showcase/hero-banner.png" alt="DabbaDay — Meals that fit real life showcase" width="100%" />

# DabbaDay

**Meals that fit real life.**  
Product design case study and interactive web prototype for a flexible prepaid home-style meal subscription.

<a href="https://dabbaday.vercel.app"><img src="docs/buttons/btn-open-live-app.png" alt="Open Live Web App" height="54" /></a>&nbsp;<a href="https://www.figma.com/proto/ZGi8FQOpS0zqqTPE5LL3Ty/Kiwi-assignment?node-id=82-51451&t=rDjOPFghM5copRt1-1&scaling=min-zoom&content-scaling=fixed&page-id=82%3A46219&starting-point-node-id=82%3A51451"><img src="docs/buttons/btn-open-figma-deck.png" alt="View Case Study in Figma" height="54" /></a>

> **Tip:** Use mobile responsive breakpoints (`375px–430px`) in browser DevTools—or open the live preview link directly on your phone—for the best experience.

- **Open Live Web App** — Launches the interactive React + TypeScript prototype at `dabbaday.vercel.app`.
- **View Case Study in Figma** — Opens the clickable case-study walkthrough inside Figma.

---

## Project Context & Overview

> **Project Context:** Independent product design and frontend engineering case study built around a prepaid daily meal-subscription scenario (regular lunch & dinner plans, a strict **9 PM previous-day cutoff**, and end-of-cycle meal credits). Illustrative baseline constraints (**41%** skip-related support tickets, **~1 in 9** delivered meals uneaten, and **2.4×** higher non-renewal after 3+ unwanted meals/month) frame the design problem; all flows are implemented in a verified interactive React + TypeScript prototype using local sample data.

Prepaid meal subscriptions remove daily cooking friction, yet fail when subscribers must rely on memory before a previous-day cutoff. When workdays or travel plans shift unexpectedly, customers end up with unwanted deliveries, wasted food, and uncertainty over whether skipped meals were credited.

**DabbaDay** replaces skip-heavy cancellation UI with calm defaults and predictable flexibility:

- **Tomorrow-first Home:** Separates tonight's live tiffin tracker from tomorrow's lunch and dinner, pairing dish previews with neutral **Manage** buttons and a quiet countdown clock.
- **Reversible control before 9 PM:** Opens a focused action sheet to **Keep as planned**, swap to a lighter comfort bowl (*Moong Dal Khichdi*), or **Skip this meal**—dimming skipped imagery, offering instant undo, and reflecting `+1 meal` live in the header balance.
- **Multi-horizon planning (`My Meals`):** Combines focused single-day edits (**Day**) with a full-week status scan (**Week**), early day confirmation from Home, and one-tap **Going away?** trip pauses.
- **Cycle-end credit transparency (`Meals details`):** Clarifies eligible pre-9 PM skips, post-cutoff requests, and exact subscription end-date extensions (`Dec 29 → Dec 30`).
- **Personalization (`Profile`):** Saves dietary style, spice level, roti preference, kitchen notes, drop-off hook instructions, and an opt-in **7:30 PM WhatsApp check-in** ahead of cutoff.

---

## Responsive Web & Mobile Experience

Designed mobile-first at `375px` for comfortable one-handed thumb interactions, with responsive multi-column composition adapting cleanly to desktop (`1440px`).

<img src="docs/showcase/responsive-web-view.png" alt="DabbaDay responsive web view on 1440px desktop and 375px mobile" width="100%" />

---

## End-to-End Flows

### 1 · Meal Change, Skip Feedback & Balance Update

<img src="docs/showcase/change-flow-strip.png" alt="Meal management flow showing 9 PM cutoff badge, dimmed skip state, coin flip to 19 Meals, and confirmation" width="100%" />

### 2 · Multi-Horizon Planning & Cycle-End Credit Trust

<img src="docs/showcase/planning-and-trust.png" alt="My Meals Day view, Week view, Going away multi-day pause, and Meals details credit ledger" width="100%" />

---

## Screen & Capture Directory

Every button below opens the exact mobile (`375×812`) or desktop (`1440×900`) screen capture directly:

| Screen | Open Capture | What It Shows |
| :--- | :--- | :--- |
| **Home · Mobile** | <a href="docs/screenshots/mobile-home.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open Home Mobile Screenshot" height="38" /></a> | Live delivery card, tomorrow's meals, weekly preview & liquid-glass nav |
| **Home · Desktop Web** | <a href="docs/screenshots/web-desktop-home.png"><img src="docs/buttons/btn-desktop-screen.png" alt="Open Home Desktop Web Screenshot" height="38" /></a> | Multi-column responsive grid with full-week cards |
| **Live Delivery Tracker** | <a href="docs/screenshots/mobile-tracker.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open Live Tracker Screenshot" height="38" /></a> | Preparing → Out for delivery → Delivered steps & door-hook note |
| **My Meals · Day View** | <a href="docs/screenshots/mobile-meals-day.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open My Meals Day Screenshot" height="38" /></a> | Single-date lunch & dinner controls + Going away? card |
| **My Meals · Week (Mobile)** | <a href="docs/screenshots/mobile-meals-week.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open My Meals Week Mobile Screenshot" height="38" /></a> | Daily groups showing closed vs. open 9 PM edit deadlines |
| **My Meals · Week (Desktop)** | <a href="docs/screenshots/web-desktop-meals-week.png"><img src="docs/buttons/btn-desktop-screen.png" alt="Open My Meals Week Desktop Screenshot" height="38" /></a> | Two-column weekly meal status overview |
| **Advance Day Check-in** | <a href="docs/screenshots/mobile-advance-day.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open Advance Day Sheet Screenshot" height="38" /></a> | Early confirmation sheet for upcoming Mon–Fri meals from Home |
| **Meal Sheet (9 PM Cutoff)** | <a href="docs/screenshots/mobile-manage-keep.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open Meal Sheet Keep State Screenshot" height="38" /></a> | Progressive Keep, Swap, or Skip sheet with inline cutoff pill |
| **Skip Preview (Dimmed)** | <a href="docs/screenshots/mobile-manage-skip.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open Skip Dimmed Preview Screenshot" height="38" /></a> | Grayscale dish preview + optional skip reason chips |
| **Skip Confirmation (`19 Meals`)** | <a href="docs/screenshots/mobile-skip-success.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open Skip Confirmation Screenshot" height="38" /></a> | Coin flip balance update (`18 → 19 Meals`) + Undo recovery |
| **Going Away? Multi-Day Pause** | <a href="docs/screenshots/mobile-pause.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open Going Away Pause Screenshot" height="38" /></a> | Range selection & presets showing exact paused meal credits (`+6`) |
| **Meals Details Ledger** | <a href="docs/screenshots/mobile-meals-details.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open Meals Details Ledger Screenshot" height="38" /></a> | Cycle-end extension bar, credit filters & Help/Support entry |
| **Profile & Preferences** | <a href="docs/screenshots/mobile-profile.png"><img src="docs/buttons/btn-mobile-screen.png" alt="Open Profile Screen Screenshot" height="38" /></a> | Plan balance card, kitchen taste defaults, address & WhatsApp nudge |

---

## Quick Links

<a href="https://dabbaday.vercel.app"><img src="docs/buttons/btn-open-live-app.png" alt="Open Live Web App" height="50" /></a>&nbsp;<a href="https://www.figma.com/proto/ZGi8FQOpS0zqqTPE5LL3Ty/Kiwi-assignment?node-id=82-51451&t=rDjOPFghM5copRt1-1&scaling=min-zoom&content-scaling=fixed&page-id=82%3A46219&starting-point-node-id=82%3A51451"><img src="docs/buttons/btn-open-figma-deck.png" alt="View Case Study in Figma" height="50" /></a>

> Use mobile responsive breakpoints (`375px–430px`) for the best experience.

## Repository Structure

```text
├── src/                  # React + TypeScript interactive web prototype
├── public/images/        # Dish & delivery photography
└── docs/
    ├── buttons/          # High-DPI CTA button assets for README navigation
    ├── showcase/         # Hero, responsive & flow showcase compositions
    └── screenshots/      # Mobile (375px) & desktop web (1440px) captures
```

## Run Locally

```bash
npm install
npm run dev
```

*(Built with local sample state for interactive walkthroughs.)*
