# DabbaDay

**Meals that fit real life.**  
Product design case study and interactive mobile-first web prototype for **DabbaDay**, a prepaid home-style meal subscription service.

## What this case study is about

Prepaid meal subscriptions promise convenience, yet often rely too heavily on subscribers remembering to skip meals before a fixed previous-day cutoff. When workdays shift unexpectedly, customers end up with unwanted deliveries, wasted food, and frustration around whether skipped meals are credited properly.

DabbaDay rethinks that experience around calm defaults and predictable control:

- **Tomorrow-first Home:** Surfaces tonight's live delivery separately from tomorrow's lunch and dinner, paired with a contextual 9 PM cutoff countdown and neutral **Manage** controls rather than prominent cancellation buttons.
- **Focused Meal Management:** Allows customers to **Keep as planned**, switch to a lighter bowl (**Moong Dal Khichdi**), or **Skip this meal** before 9 PM with immediate confirmation feedback, undo support, and real-time balance updates.
- **Dual Planning Horizons (`My Meals`):** Supports single-day inspection (**Day**) alongside at-a-glance status scanning (**Week**), proactive early day confirmation from Home, and multi-day **Going away?** pauses.
- **Cycle-End Credit Clarity (`Meals details`):** Separates active balance, eligible pre-9 PM skips, post-cutoff requests, and exact subscription end-date extensions (`Dec 29 → Dec 30`).
- **Personalization (`Profile`):** Stores kitchen taste defaults, allergies/notes, drop-off instructions, and an opt-in 7:30 PM WhatsApp check-in before cutoff.

## Repository contents

- `src/` — Interactive React + TypeScript prototype (`Home`, `My Meals`, `Meal Management`, `Meals details`, `Profile`)
- `deck/index.html` — Interactive 16:9 case-study slide deck
- `deck/DabbaDay-Case-Study.pdf` — 12-slide presentation export
- `public/images/` — Food and delivery imagery used in the prototype

## Run locally

```bash
npm install
npm run dev
```

*(Built with local sample state for interactive product walkthroughs.)*
