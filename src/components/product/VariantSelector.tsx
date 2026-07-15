import type { VariantSelectorProps } from "@/types/product"

export function VariantSelector({ variants, activeVariantId, onSelect }: VariantSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {variants.map((variant) => {
        const borderClass = variant.id === activeVariantId ? "border-[#0AA288]" : "border-border"
        return (
          <button
            key={variant.id}
            type="button"
            onClick={() => onSelect(variant.id)}
            aria-pressed={variant.id === activeVariantId}
            className={`flex items-center gap-1.5 rounded-[2px] border ${borderClass} bg-background px-2.5 py-1.5 text-sm font-medium`}
          >
            <img
              src={variant.image}
              alt={variant.name}
              className="size-5 rounded-full object-cover"
            />
            <span>{variant.name}</span>
          </button>
        )
      })}
    </div>
  )
}
