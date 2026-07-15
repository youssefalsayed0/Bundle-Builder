import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"
import type { StepTriggerProps } from "@/types/product"

export function StepTrigger({ step, icon, title, selected }: StepTriggerProps) {
  return (
    <div className="flex w-full flex-col gap-2 rounded-t-[10px] py-4 group-aria-expanded/accordion-trigger:bg-[#EDF4FF] sm:py-5">
      <p className="px-4 text-xs font-semibold tracking-widest text-muted-foreground sm:px-5">
        STEP {step} OF 4
      </p>
      <div className="flex items-center justify-between border-t border-b border-border bg-transparent px-3 py-4 last:border-b sm:px-4 sm:py-5">
        <div className="flex items-center gap-2 sm:gap-3">
          {icon}
          <h2 className="text-lg font-bold sm:text-2xl">{title}</h2>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <span className="text-xs font-semibold text-primary group-aria-expanded/accordion-trigger:inline sm:text-sm">
            {selected} selected
          </span>
          <ChevronDownIcon className="size-4 shrink-0 text-primary group-aria-expanded/accordion-trigger:hidden" />
          <ChevronUpIcon className="hidden size-4 shrink-0 text-primary group-aria-expanded/accordion-trigger:inline" />
        </div>
      </div>
    </div>
  )
}
