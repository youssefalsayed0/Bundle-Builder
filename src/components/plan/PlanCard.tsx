import { Check } from "lucide-react"
import type { PlanCardProps } from "@/types/product"
import { formatPrice } from "@/lib/utils"
import { NO_VARIANT, itemKey, useBundleStore } from "@/store/bundle-store"
import { Button } from "@/components/ui/button"

export function PlanCard({ plan }: PlanCardProps) {
  const { counts, togglePlan } = useBundleStore()

  const isSelected = (counts[itemKey(plan.id, NO_VARIANT)] ?? 0) > 0

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center gap-5 rounded-2xl border ${
        isSelected ? "border-primary" : "border-0"
      } bg-white p-4 2xl:flex-row`}
    >
      {plan.discountPercent && (
        <span className="absolute start-3 top-3 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
          Save {plan.discountPercent}%
        </span>
      )}
      <div className="relative shrink-0">
        <img
          src={plan.image}
          alt={plan.title}
          className="size-28 rounded-xl object-contain sm:size-32"
        />
      </div>

      <div className="flex w-full min-w-0 flex-1 flex-col gap-3">
        <div className="space-y-1">
          <h3 className="text-xl font-bold">{plan.title}</h3>
          <p className="text-sm text-muted-foreground">
            {plan.description}{" "}
            <a href={plan.learnMoreUrl} className="text-primary underline underline-offset-2">
              Learn More
            </a>
          </p>
        </div>

        <ul>
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Check className="size-4 shrink-0 text-primary" />
              {feature}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between">
          <Button
            variant={isSelected ? "outline" : "default"}
            onClick={() => togglePlan(plan.id)}
          >
            {isSelected ? "Remove" : "Add plan"}
          </Button>
          <div className="flex items-baseline gap-2">
            {plan.originalPrice && (
              <span className="text-sm font-semibold text-destructive line-through">
                {formatPrice(plan.originalPrice)}
              </span>
            )}
            <span className="text-lg font-bold">{formatPrice(plan.price)}</span>
            <span className="text-sm text-muted-foreground">/ {plan.billingPeriod}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
