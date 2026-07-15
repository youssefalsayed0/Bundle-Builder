# Bundle Builder — Frontend Take-Home

A multi-step security-system bundle builder with a live review panel. Users move
through a 4-step accordion (cameras → plan → sensors → extra protection), pick
products and color variants, adjust quantities, and watch a review/checkout panel
recalculate in real time. The configuration persists to `localStorage` via
**Save my system for later**.

---

## Run instructions

Requires **Node 18+** (developed on Node 24) and npm.

```bash
# from a clean clone
npm install
npm run dev
```

Then open the URL Vite prints (default **http://localhost:5173**).

Other scripts:

```bash
npm run build      # type-check (tsc -b) + production build to dist/
npm run preview    # serve the production build locally
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

The app is fully client-side — no backend or environment variables needed.

---

## Stack

- **React 19** + **TypeScript** (Vite)
- **Tailwind CSS v4**
- **shadcn/ui** (Radix primitives — Accordion, Button, Sonner toaster, etc.)
- **Zustand** for global state
- **localStorage** for persistence

---

## Architecture

**Component-per-responsibility.** Each piece of UI is its own small component:

```
src/
├─ App.tsx                     # page layout, the 4-step accordion, per-step "N selected" counts
├─ main.tsx                    # app entry, ThemeProvider + Toaster
├─ store/
│  └─ bundle-store.ts          # Zustand store: all selection state + derived helpers
├─ components/
│  ├─ product/
│  │  ├─ ProductCard.tsx       # one product: image, variants, stepper, price
│  │  ├─ VariantSelector.tsx   # color/variant chips
│  │  ├─ QuantityStepper.tsx   # −/＋ control (reused by cards and cart)
│  │  ├─ StepTrigger.tsx       # accordion step header (step label, title, "N selected")
│  │  └─ StepNextButton.tsx    # "Next: …" step advance button
│  ├─ plan/PlanCard.tsx        # plan is a toggle (no quantity)
│  ├─ cart/
│  │  ├─ Cart.tsx              # the review panel — fully derived from the store
│  │  └─ CartLineItem.tsx      # one review line (thumbnail, stepper, price)
│  └─ ui/                      # shadcn primitives
├─ data/
│  ├─ products.json            # cameras
│  ├─ sensors.json
│  ├─ accessories.json
│  └─ plans.json
├─ types/product.ts            # all shared types & component prop interfaces
└─ lib/utils.ts                # cn(), formatPrice()
```

**Single source of truth for state.** All data manipulation across the project
goes through one Zustand store (`bundle-store.ts`). It holds `counts` (quantity
per `productId:variantId`), `selectedVariant` (active variant per product), and
`openStep`. Both the product cards *and* the review panel read/write the same
store, so a quantity change on a card and the matching line in the cart are always
in sync — there's no duplicated state.

**Derived, not stored.** Totals, savings, the grouped review lines, and each step's
"N selected" count are all computed from the store on render — never written back
into state — so they can't drift out of sync.

**Per-variant quantities.** Each variant of a product is tracked independently
(Red ×2 and Blue ×0 coexist). The card's stepper is bound to whichever variant is
currently active; switching color swaps which count it edits, and the review panel
shows a separate line for every variant with a count above zero.

**Data-driven.** Products/plans/sensors/accessories are plain JSON. Rendering maps
over data — no per-product markup. Swapping in real catalog data means editing JSON,
not components.

**Persistence.** `Save my system for later` writes the whole store to `localStorage`;
on load the store rehydrates from it, restoring the exact configuration (quantities,
active variants, and open step) on reload or return.

**Conventions followed**

- Types live centrally in `src/types/product.ts` — never inline in components.
- Tailwind for all styling; shadcn/Radix for interactive primitives.
- Responsive from phone → desktop (grid column counts and the cart layout adapt
  across `sm` / `md` / `lg` / `xl` / `2xl`).

---

## How this was built

Built in roughly a **1-hour timeline**, with about **60% of the work assisted by an
AI tool**, used deliberately for token/time efficiency rather than blanket
generation. AI was used for:

- **Planning** the architecture (state shape, component split, persistence approach).
- **JSON seed data** generation.
- **The Zustand store** — after discussing the state model and trade-offs first.
- **Code review** — catching bugs and edge cases.
- **Normalizing & readability** — consistent naming, plain/human code.
- **De-overengineering** — flagging and removing anything more complex than the task
  needed (e.g. dropping an earlier Context/reducer layer in favor of a simple store).
- **This README** — the file you're reading was written by the AI tool too, from the
  actual project state.

The design decisions, integration, and final polish were driven manually — AI was a
tool for speed and a second pair of eyes, not an autopilot.

### Token efficiency

Staying at ~60% AI assist within a 1-hour budget came down to keeping the AI's context
small and its output disciplined:

- **Good prompting** — tight, specific asks scoped to one change at a time, so the model
  only touched what was needed instead of regenerating whole files.
- **lean-ctx** — a context runtime used for reading, searching, and running commands with
  compact, compressed output instead of dumping full files into context. This kept token
  usage low across a long session of incremental edits.
- **The `ponytail` skill** — used to keep the AI from overcoding: it steers toward the
  simplest implementation that satisfies the task and flags anything more elaborate than
  needed, which is how the earlier over-engineered state layer got cut down to a plain
  Zustand store.

---

## Notes & trade-offs

- **No backend.** JSON is served locally and read via imports; a small API would be
  a straightforward extension but wasn't required.
- **Placeholder Checkout.** Checkout shows a success toast; there's no real order flow.
- **Store reads are coarse.** Components subscribe to the store broadly rather than via
  fine-grained selectors — fine at this size and easier to read; selectors would be the
  optimization if the tree grew.
