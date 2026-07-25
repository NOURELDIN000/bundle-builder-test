# Bundle Builder — Frontend Take-Home

A two-column bundle builder (4-step accordion + live review panel), built with **React + Vite + Tailwind CSS**, fully data-driven from `src/data/products.json`.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to /dist
npm run preview   # serve the production build
```

No backend required — the catalog is a local JSON file and persistence uses `localStorage`.

## Project structure

```
src/
  data/products.json      # single source of truth: categories + products
  hooks/useBundleState.js # all selection state, qty logic, persistence
  utils/pricing.js        # pure helpers: totals, active lines, formatting
  components/
    Icon.jsx              # step icons + original product glyphs (no external art)
    AccordionStep.jsx      # one step: header, card grid, Next button
    ProductCard.jsx         # badge, art, copy, variant chips, stepper, price
    VariantSelector.jsx     # color/variant chip row
    QuantityStepper.jsx     # shared -/qty/+ control (card + review panel)
    ReviewPanel.jsx          # "Your security system" summary
  App.jsx                  # layout + totals computation
```

## How selection state works

Each product has a `qtyByVariant` map (or a single `base` key for products with no variants), plus an `activeVariantId` pointer. Switching the active color chip **only** changes which variant's count the card's stepper is bound to — every variant keeps its own independent quantity, so switching Red → Blue and back never loses the Red count. The review panel renders one line per `(product, variant)` pair with qty > 0, so both Red (×2) and Blue can show simultaneously once both have stock.

Card steppers and review-panel steppers call the exact same `setQty(productId, variantId, qty)` mutator, so they're always in sync by construction — there's no separate "sync" step to get wrong.

The **Plan** category is the one place this differs: plans are radio-style (`singleSelect: true` on the category), so picking one zeroes out any other plan in that category and the review line has no stepper, matching the design.

The **Sense Hub** is flagged `locked: true` — its quantity is fixed and its stepper is rendered disabled in both the card and the review line, since it's a required component with no user control in the design.

## Persistence ("Save my system for later")

Clicking the link serializes `{ selections, openStep }` to `localStorage` under `bundle-builder:v1`. On load, if a saved payload exists it's merged onto the default seed (so a newly added catalog product still shows up even for a returning visitor). Nothing is written to storage until the user explicitly clicks Save — so an unsaved in-progress change is *not* silently persisted on refresh, matching "configure → save → leave → return → it's all still there."

## Responsiveness

The two-column desktop layout collapses to a single stacked column below Tailwind's `lg` breakpoint (review panel moves below the builder). Card grids use `auto-fill, minmax(220px, 1fr)` so they naturally reflow from 1 → 2 → 3+ columns depending on available width instead of a hard-coded column count.

## Assumptions / judgment calls

The take-home doc was thorough on behavior but the shared screenshots had a couple of internally inconsistent numbers (e.g. a product card's per-unit price didn't always multiply out to the review panel's line total for that same product at qty 2). Rather than guess which number was the "real" one, I made pricing internally consistent end-to-end:

- **Product cards always show the per-unit price** (list + sale), regardless of quantity.
- **Review panel lines show `unit price × quantity`.**
- The **grand total, savings callout, and "as low as $/mo" financing line** are all *computed* from the line items (financing = one-time total ÷ 12), not hard-coded — so they stay correct as quantities change instead of drifting from what's actually in the cart.
- The one-time **total excludes the monthly plan fee** (a recurring charge shown on its own line), matching how the mockup's shipping/guarantee/financing block reads as one-time-purchase math.

I also added one extra unselected product to the Plan, Sensors, and Accessories steps beyond what appeared in the screenshots (a second plan tier, a door/window sensor, a wall mount) — purely to demonstrate the data-driven grid with more than one product per step, since only the Cameras step was shown fully expanded in the screenshots. All of this lives in `products.json`, so removing or adding real catalog items requires no component changes.

## Product imagery

`public/images/` holds the actual exported Figma assets (camera product shots, the microSD/hub/motion-sensor photos, the Wyze shield logo, the truck icon, and the 100%-guarantee starburst) — these are referenced from `products.json` / `extras` and rendered directly, replacing the placeholder SVG glyphs `Icon.jsx` originally shipped with. The SVG glyphs are still in `Icon.jsx` as a fallback for any product added to the catalog without a photo (see `plan-none`, `sensor-door`, `acc-wallmount`).

Three of the exported camera images (Cam v4, Cam Pan v3, Floodlight v2) already have the "Save X%" badge baked into the PNG itself, so `badgeInImage: true` on those products suppresses the app's own badge overlay to avoid stacking two badges.
