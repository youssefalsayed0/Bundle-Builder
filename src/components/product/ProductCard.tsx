import type { ProductCardProps } from "@/types/product"
import { formatPrice } from "@/lib/utils"
import { getProductCount, itemKey, useBundleStore } from "@/store/bundle-store"
import { VariantSelector } from "./VariantSelector"
import { QuantityStepper } from "./QuantityStepper"

export function ProductCard({ product }: ProductCardProps) {
  const { counts, selectedVariant, selectVariant, addOne, removeOne } = useBundleStore()

  const activeVariantId = selectedVariant[product.id]
  const count = counts[itemKey(product.id, activeVariantId)] ?? 0
  const isSelected = getProductCount(counts, product) > 0

  const activeVariant = product.variants.find((variant) => variant.id === activeVariantId)
  const image = activeVariant?.image ?? product.image
  const borderClass = isSelected ? "border-primary" : "border-0"

  return (
    <div
      className={`relative flex h-full w-full flex-col rounded-[10px] items-center gap-4 rounded-2xl border ${borderClass} bg-white  p-4 2xl:flex-row`}
    >
      {product.discountPercent && (
        <span className="absolute start-3 top-3 z-2 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
          Save {product.discountPercent}%
        </span>
      )}
      <div className="relative shrink-0">
        <img
          src={image}
          alt={product.title}
          className="mt-3 size-28 object-contain sm:size-32 2xl:mt-0"
        />
      </div>

      <div className="flex w-full min-w-0 flex-1 flex-col gap-3">
        <div className="space-y-1">
          <h3 className="text-xl font-semibold">{product.title}</h3>
          <p className="text-sm text-muted-foreground">
            {product.description}{" "}
            <a href={product.learnMoreUrl} className="text-[#0000EE] underline underline-offset-2">
              Learn More
            </a>
          </p>
        </div>

        {product.variants.length > 0 && (
          <VariantSelector
            variants={product.variants}
            activeVariantId={activeVariantId}
            onSelect={(variantId) => selectVariant(product.id, variantId)}
          />
        )}

        <div className="flex items-center justify-between">
          <QuantityStepper
            quantity={count}
            onIncrement={() => addOne(product.id, activeVariantId)}
            onDecrement={() => removeOne(product.id, activeVariantId)}
          />
          <div className="flex flex-col items-end">
            {product.originalPrice && (
              <span className="text-sm font-semibold text-destructive line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-sm font-semibold text-muted-foreground">
              {formatPrice(product.price)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
