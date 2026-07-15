import { Minus, Plus } from "lucide-react"
import type { QuantityStepperProps } from "@/types/product"
import { Button } from "@/components/ui/button"

export function QuantityStepper({ quantity, onIncrement, onDecrement, min = 0 }: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="icon-sm"
        aria-label="Decrease quantity"
        disabled={quantity <= min}
        onClick={onDecrement}
      >
        <Minus />
      </Button>
      <span className="w-4 text-center text-sm font-medium tabular-nums">{quantity}</span>
      <Button variant="outline" size="icon-sm" aria-label="Increase quantity" onClick={onIncrement}>
        <Plus />
      </Button>
    </div>
  )
}
