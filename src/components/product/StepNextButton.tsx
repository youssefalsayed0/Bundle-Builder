import type { StepNextButtonProps } from "@/types/product"
import { Button } from "@/components/ui/button"

export function StepNextButton({ label, onClick }: StepNextButtonProps) {
  return (
    <div className="mt-4 flex justify-center">
      <Button
        variant="outline"
        size="lg"
        className="h-10 rounded-[7px] bg-transparent border-primary  px-8 text-base font-semibold text-primary hover:bg-primary/5 hover:text-primary"
        onClick={onClick}
      >
        {label}
      </Button>
    </div>
  )
}
