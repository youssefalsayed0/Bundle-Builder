import type { CartLineItemProps } from "@/types/product"
import { formatPrice } from "@/lib/utils"
import { useBundleStore } from "@/store/bundle-store"
import { QuantityStepper } from "@/components/product/QuantityStepper"

export function CartLineItem({ line }: CartLineItemProps) {
  const { addOne, removeOne } = useBundleStore()

  return (
    <div className="flex items-center gap-2 py-3 sm:gap-3">
      <img
        src={line.image}
        alt={line.title}
        className="size-12 shrink-0 rounded-lg bg-white object-contain p-1 sm:size-14"
      />

      {/* Mobile: title on top, stepper + price share a row below. sm+: all in one row. */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <p className="min-w-0 flex-1 text-sm font-medium">{line.title}</p>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <QuantityStepper
            quantity={line.quantity}
            onIncrement={() => addOne(line.productId, line.variantId)}
            onDecrement={() => removeOne(line.productId, line.variantId)}
          />
          <div className="flex w-16 shrink-0 flex-col items-end sm:w-20">
            {line.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(line.originalPrice)}
              </span>
            )}
            <span className="text-sm font-semibold text-primary">{formatPrice(line.price)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
