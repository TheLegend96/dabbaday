<p align="center">
  <img src="docs/showcase/hero-banner.png" alt="DabbaDay — Meals that fit real life showcase" width="100%" />
</p>

<h1 align="center">DabbaDay</h1>

<p align="center">
  <strong>Meals that fit real life.</strong><br />
  Product design case study and interactive web prototype for a flexible prepaid home-style meal subscription.
</p>

<p align="center">
  <a href="https://dabbaday.vercel.app">
    <img src="docs/buttons/btn-open-live-app.svg" alt="Open Live Web Prototype on Vercel" height="44" />
  </a>
  &nbsp;&nbsp;
  <a href="https://www.figma.com/proto/ZGi8FQOpS0zqqTPE5LL3Ty/Kiwi-assignment?node-id=82-51451&t=rDjOPFghM5copRt1-1&scaling=min-zoom&content-scaling=fixed&page-id=82%3A46219&starting-point-node-id=82%3A51451">
    <img src="docs/buttons/btn-open-figma-deck.svg" alt="View Case Study Slide Deck in Figma" height="44" />
  </a>
  &nbsp;&nbsp;
  <a href="deck/DabbaDay-Case-Study.pdf">
    <img src="docs/buttons/btn-open-pdf-deck.svg" alt="Read 12-Slide Case Study PDF" height="44" />
  </a>
</p>

<p align="center">
  <sub>
    <strong>Live Web Prototype</strong> opens the mobile &amp; desktop web app &nbsp;·&nbsp;
    <strong>Figma Case Study</strong> opens the interactive slide deck walkthrough &nbsp;·&nbsp;
    <strong>Case Study PDF</strong> opens the 12-slide presentation
  </sub>
</p>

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

## Screen & Capture Directory

Every button below opens the exact mobile (`375×812`) or desktop (`1440×900`) screen capture directly:

| Screen | Open Capture | What It Shows |
| :--- | :--- | :--- |
| **Home · Mobile** | <a href="docs/screenshots/mobile-home.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open Home Mobile Screenshot" height="32" /></a> | Live delivery card, tomorrow's meals, weekly preview & liquid-glass nav |
| **Home · Desktop Web** | <a href="docs/screenshots/web-desktop-home.png"><img src="docs/buttons/btn-desktop-screen.svg" alt="Open Home Desktop Web Screenshot" height="32" /></a> | Multi-column responsive grid with full-week cards |
| **Live Delivery Tracker** | <a href="docs/screenshots/mobile-tracker.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open Live Tracker Screenshot" height="32" /></a> | Preparing → Out for delivery → Delivered steps & door-hook note |
| **My Meals · Day View** | <a href="docs/screenshots/mobile-meals-day.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open My Meals Day Screenshot" height="32" /></a> | Single-date lunch & dinner controls + Going away? card |
| **My Meals · Week (Mobile)** | <a href="docs/screenshots/mobile-meals-week.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open My Meals Week Mobile Screenshot" height="32" /></a> | Daily groups showing closed vs. open 9 PM edit deadlines |
| **My Meals · Week (Desktop)** | <a href="docs/screenshots/web-desktop-meals-week.png"><img src="docs/buttons/btn-desktop-screen.svg" alt="Open My Meals Week Desktop Screenshot" height="32" /></a> | Two-column weekly meal status overview |
| **Advance Day Check-in** | <a href="docs/screenshots/mobile-advance-day.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open Advance Day Sheet Screenshot" height="32" /></a> | Early confirmation sheet for upcoming Mon–Fri meals from Home |
| **Meal Sheet (9 PM Cutoff)** | <a href="docs/screenshots/mobile-manage-keep.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open Meal Sheet Keep State Screenshot" height="32" /></a> | Progressive Keep, Swap, or Skip sheet with inline cutoff pill |
| **Skip Preview (Dimmed)** | <a href="docs/screenshots/mobile-manage-skip.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open Skip Dimmed Preview Screenshot" height="32" /></a> | Grayscale dish preview + optional skip reason chips |
| **Skip Confirmation (`19 Meals`)** | <a href="docs/screenshots/mobile-skip-success.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open Skip Confirmation Screenshot" height="32" /></a> | Coin flip balance update (`18 → 19 Meals`) + Undo recovery |
| **Going Away? Multi-Day Pause** | <a href="docs/screenshots/mobile-pause.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open Going Away Pause Screenshot" height="32" /></a> | Range selection & presets showing exact paused meal credits (`+6`) |
| **Meals Details Ledger** | <a href="docs/screenshots/mobile-meals-details.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open Meals Details Ledger Screenshot" height="32" /></a> | Cycle-end extension bar, credit filters & Help/Support entry |
| **Profile & Preferences** | <a href="docs/screenshots/mobile-profile.png"><img src="docs/buttons/btn-mobile-screen.svg" alt="Open Profile Screen Screenshot" height="32" /></a> | Plan balance card, kitchen taste defaults, address & WhatsApp nudge |

---

## Quick Links

<p align="left">
  <a href="https://dabbaday.vercel.app">
    <img src="docs/buttons/btn-open-live-app.svg" alt="Open Live Web Prototype" height="40" />
  </a>
  &nbsp;
  <a href="https://www.figma.com/proto/ZGi8FQOpS0zqqTPE5LL3Ty/Kiwi-assignment?node-id=82-51451&t=rDjOPFghM5copRt1-1&scaling=min-zoom&content-scaling=fixed&page-id=82%3A46219&starting-point-node-id=82%3A51451">
    <img src="docs/buttons/btn-open-figma-deck.svg" alt="View Case Study in Figma" height="40" />
  </a>
  &nbsp;
  <a href="deck/DabbaDay-Case-Study.pdf">
    <img src="docs/buttons/btn-open-pdf-deck.svg" alt="Read Case Study PDF" height="40" />
  </a>
</p>

## Repository Structure

```text
├── src/                  # React + TypeScript interactive web prototype
├── public/images/        # Dish & delivery photography
├── deck/                 # 12-slide case study (DabbaDay-Case-Study.pdf + index.html)
└── docs/
    ├── buttons/          # Custom SVG CTA button components for README navigation
    ├── showcase/         # Hero, responsive & flow showcase compositions
    └── screenshots/      # Mobile (375px) & desktop web (1440px) captures
```

## Run Locally

```bash
npm install
npm run dev
```

*(Built with local sample state for interactive walkthroughs.)*
