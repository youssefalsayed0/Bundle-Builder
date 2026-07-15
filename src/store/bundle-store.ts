import { create } from "zustand"
import type { Product, Plan, StepId } from "@/types/product"
import products from "@/data/products.json"
import sensors from "@/data/sensors.json"
import accessories from "@/data/accessories.json"
import plans from "@/data/plans.json"

export const NO_VARIANT = "_default"

export const allProducts = [
  ...(products as Product[]),
  ...(sensors as Product[]),
  ...(accessories as Product[]),
]
export const allPlans = plans as Plan[]

export const stepTitles: Record<StepId, string> = {
  cameras: "Choose your cameras",
  plan: "Choose your plan",
  sensors: "Choose your sensors",
  protection: "Add extra protection",
}

const stepOrder: StepId[] = ["cameras", "plan", "sensors", "protection"]

export function getNextStep(step: StepId): StepId | null {
  const index = stepOrder.indexOf(step)
  return index === stepOrder.length - 1 ? null : stepOrder[index + 1]
}

// Each product/variant gets its own count, keyed by "productId:variantId".
export function itemKey(productId: number | string, variantId: string) {
  return `${productId}:${variantId}`
}

function getInitialCounts() {
  const counts: Record<string, number> = {}
  const selectedVariant: Record<string, string> = {}

  for (const product of allProducts) {
    if (product.variants.length === 0) {
      counts[itemKey(product.id, NO_VARIANT)] = product.defaultQuantity ?? 0
      selectedVariant[product.id] = NO_VARIANT
    } else {
      for (const variant of product.variants) {
        counts[itemKey(product.id, variant.id)] = variant.defaultQuantity ?? 0
      }
      selectedVariant[product.id] = product.defaultActiveVariantId ?? product.variants[0].id
    }
  }

  for (const plan of allPlans) {
    counts[itemKey(plan.id, NO_VARIANT)] = 0
    selectedVariant[plan.id] = NO_VARIANT
  }

  return { counts, selectedVariant }
}

interface BundleStore {
  counts: Record<string, number>
  selectedVariant: Record<string, string>
  openStep: StepId | ""

  selectVariant: (productId: number | string, variantId: string) => void
  addOne: (productId: number | string, variantId: string) => void
  removeOne: (productId: number | string, variantId: string) => void
  togglePlan: (planId: string) => void
  setOpenStep: (step: StepId | "") => void

  save: () => void
  load: () => void
}

const STORAGE_KEY = "wyze-bundle-builder"

export const useBundleStore = create<BundleStore>((set, get) => ({
  ...getInitialCounts(),
  openStep: "cameras",

  selectVariant: (productId, variantId) =>
    set((state) => ({ selectedVariant: { ...state.selectedVariant, [productId]: variantId } })),

  addOne: (productId, variantId) =>
    set((state) => {
      const key = itemKey(productId, variantId)
      return { counts: { ...state.counts, [key]: (state.counts[key] ?? 0) + 1 } }
    }),

  removeOne: (productId, variantId) =>
    set((state) => {
      const key = itemKey(productId, variantId)
      return { counts: { ...state.counts, [key]: Math.max(0, (state.counts[key] ?? 0) - 1) } }
    }),

  // A plan is either in or out — no quantity, so just flip it between 0 and 1.
  togglePlan: (planId) =>
    set((state) => {
      const key = itemKey(planId, NO_VARIANT)
      return { counts: { ...state.counts, [key]: state.counts[key] ? 0 : 1 } }
    }),

  setOpenStep: (step) => set({ openStep: step }),

  save: () => {
    const { counts, selectedVariant, openStep } = get()
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ counts, selectedVariant, openStep: openStep || "cameras" })
    )
  },

  load: () => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    try {
      const saved = JSON.parse(raw)
      if (saved.counts && saved.selectedVariant && saved.openStep) {
        set(saved)
      }
    } catch {
      // ignore corrupted storage
    }
  },
}))

// Total count of a product across all its variants (used for the "selected" highlight/count).
export function getProductCount(counts: Record<string, number>, product: Product) {
  const variantIds = product.variants.length ? product.variants.map((v) => v.id) : [NO_VARIANT]
  return variantIds.reduce((total, variantId) => total + (counts[itemKey(product.id, variantId)] ?? 0), 0)
}
