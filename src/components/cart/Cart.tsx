import { Truck } from "lucide-react"
import { toast } from "sonner"
import { formatPrice } from "@/lib/utils"
import { NO_VARIANT, allPlans, allProducts, itemKey, useBundleStore } from "@/store/bundle-store"
import type { CartLine, ReviewCategory } from "@/types/product"
import { Button } from "@/components/ui/button"
import { CartLineItem } from "./CartLineItem"

const categoryOrder: ReviewCategory[] = ["Cameras", "Sensors", "Accessories"]

const shipping = { title: "Fast Shipping", originalPrice: 5.99 }
const monthlyFinancing = 19.19
const guaranteeDays = 30

export function Cart() {
  const { counts, save } = useBundleStore()

  // Build a line for every product/variant with a count above zero.
  const productLines: CartLine[] = []
  for (const product of allProducts) {
    const variants = product.variants.length ? product.variants : [{ id: NO_VARIANT, name: "", image: product.image }]
    for (const variant of variants) {
      const quantity = counts[itemKey(product.id, variant.id)] ?? 0
      if (quantity === 0) continue
      productLines.push({
        key: itemKey(product.id, variant.id),
        title: variant.name ? `${product.title} (${variant.name})` : product.title,
        image: variant.image,
        quantity,
        originalPrice: product.originalPrice,
        price: product.price,
        category: product.category,
        productId: product.id,
        variantId: variant.id,
      })
    }
  }

  const planLines: CartLine[] = allPlans
    .filter((plan) => (counts[itemKey(plan.id, NO_VARIANT)] ?? 0) > 0)
    .map((plan) => ({
      key: itemKey(plan.id, NO_VARIANT),
      title: plan.title,
      image: plan.image,
      quantity: counts[itemKey(plan.id, NO_VARIANT)],
      originalPrice: plan.originalPrice,
      price: plan.price,
      category: "Plan",
      productId: plan.id,
      variantId: NO_VARIANT,
    }))

  const allLines = [...productLines, ...planLines]
  const hasItems = allLines.length > 0
  const total = allLines.reduce((sum, line) => sum + line.price * line.quantity, 0)
  const originalTotal = allLines.reduce(
    (sum, line) => sum + (line.originalPrice ?? line.price) * line.quantity,
    hasItems ? shipping.originalPrice : 0
  )
  const savings = originalTotal - total

  function handleSave() {
    save()
    toast.success("Your system has been saved for later.")
  }

  function handleCheckout() {
    toast.success("Order placed! Thanks for your purchase.")
  }

  const priceSummary = (
    <div className="flex flex-col items-end gap-1">
      <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
        as low as {formatPrice(monthlyFinancing)}/mo
      </span>
      <div className="flex items-baseline gap-2">
        <span className="text-base text-muted-foreground line-through sm:text-lg">
          {formatPrice(originalTotal)}
        </span>
        <span className="text-2xl font-bold text-primary sm:text-3xl">{formatPrice(total)}</span>
      </div>
    </div>
  )

  return (
    <div className="rounded-[10px] bg-[#EDF4FF] p-4 sm:p-5 md:grid md:grid-cols-2 md:gap-8 2xl:block">
      {/* Left: item list. On md/lg it's the left grid column; otherwise full width. */}
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold tracking-widest text-muted-foreground">REVIEW</p>
        <h2 className="text-2xl font-bold sm:text-3xl">Your security system</h2>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          Review your personalized protection system designed to keep what matters most safe.
        </p>

        <div className="mt-4 border-t border-border" />

        {categoryOrder.map((category) => {
          const lines = productLines.filter((line) => line.category === category)
          if (lines.length === 0) return null
          return (
            <div key={category} className="border-b border-border py-2">
              <p className="text-xs font-semibold tracking-widest text-muted-foreground">
                {category.toUpperCase()}
              </p>
              <div className="divide-y divide-border">
                {lines.map((line) => (
                  <CartLineItem key={line.key} line={line} />
                ))}
              </div>
            </div>
          )
        })}

        {planLines.map((plan) => (
          <div key={plan.key} className="flex items-center gap-3 border-b border-border py-4">
            <img
              src={plan.image}
              alt={plan.title}
              className="size-10 shrink-0 rounded-lg bg-white object-contain p-1"
            />
            <p className="flex-1 text-base font-semibold">{plan.title}</p>
            <div className="flex flex-col items-end">
              {plan.originalPrice && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(plan.originalPrice)}
                </span>
              )}
              <span className="text-sm font-semibold text-primary">{formatPrice(plan.price)}</span>
            </div>
          </div>
        ))}

        {hasItems && (
          <div className="flex items-center gap-3 py-4 ">
<div className="bg-white rounded-[10px] p-2">
<Truck className="size-8 shrink-0 text-emerald-600" />

</div>
            <p className="flex-1 text-base font-medium">{shipping.title}</p>
            <div className="flex flex-col items-end">
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(shipping.originalPrice)}
              </span>
              <span className="text-sm font-semibold text-primary">FREE</span>
            </div>
          </div>
        )}
      </div>

      {/* Right: summary. On md/lg it's the right grid column; otherwise full width below the list. */}
      {hasItems && (
        <div className="flex flex-col md:justify-start">
          <div className="flex items-center gap-4">
            <img
              src="/badge.png"
              alt={`${guaranteeDays}-Day Wyze Satisfaction Guarantee`}
              className="size-20 shrink-0 object-contain sm:size-24"
            />
            {/* md/lg: returns copy beside the badge. Other sizes: the total sits here instead. */}
            <div className="hidden md:block 2xl:hidden">
              <p className="text-base font-bold">{guaranteeDays}-day hassle-free returns</p>
              <p className="text-sm text-muted-foreground">
                If you're not totally in love with the product, we will refund you 100%.
              </p>
            </div>
            <div className="ms-auto md:hidden 2xl:block">{priceSummary}</div>
          </div>

          {/* md/lg only: total on its own row under the badge/returns copy. */}
          <div className="mt-4 hidden md:flex md:justify-end 2xl:hidden">{priceSummary}</div>

          {savings > 0 && (
            <p className="mt-2 mx-auto text-center text-sm font-medium text-emerald-600 md:text-start">
              Congrats! You're saving {formatPrice(savings)} on your security bundle!
            </p>
          )}

          <Button size="lg" className="mt-4 w-full text-base" onClick={handleCheckout}>
            Checkout
          </Button>

          <button
            type="button"
            onClick={handleSave}
            className="mt-3 text-center text-sm text-muted-foreground underline underline-offset-2"
          >
            Save my system for later
          </button>
        </div>
      )}
    </div>
  )
}
