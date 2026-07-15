import type { ReactNode } from "react"

export type StepId = "cameras" | "plan" | "sensors" | "protection"
export type ReviewCategory = "Cameras" | "Sensors" | "Accessories" | "Plan"

export interface ProductVariant {
  id: string
  name: string
  swatch: string
  image: string
  defaultQuantity?: number
}

export interface Product {
  id: number
  step: StepId
  category: ReviewCategory
  title: string
  description: string
  learnMoreUrl: string
  image: string
  originalPrice?: number
  price: number
  discountPercent?: number
  defaultQuantity?: number
  defaultActiveVariantId?: string
  variants: ProductVariant[]
}

export interface Plan {
  id: string
  step: "plan"
  category: "Plan"
  title: string
  description: string
  learnMoreUrl: string
  image: string
  originalPrice?: number
  price: number
  discountPercent?: number
  billingPeriod: string
  features: string[]
}

/** One line item shown in the review panel/cart. */
export interface CartLine {
  key: string
  title: string
  image: string
  quantity: number
  originalPrice?: number
  price: number
  category: ReviewCategory
  productId: number | string
  variantId: string
}

export interface ProductCardProps {
  product: Product
}

export interface PlanCardProps {
  plan: Plan
}

export interface VariantSelectorProps {
  variants: ProductVariant[]
  activeVariantId: string
  onSelect: (variantId: string) => void
}

export interface QuantityStepperProps {
  quantity: number
  onIncrement: () => void
  onDecrement: () => void
  min?: number
}

export interface StepTriggerProps {
  step: number
  icon: ReactNode
  title: string
  selected: number
}

export interface StepNextButtonProps {
  label: string
  onClick: () => void
}

export interface CartLineItemProps {
  line: CartLine
}
