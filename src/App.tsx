import { useEffect } from "react"
import { Camera, Shield, Radio, Grid3x3 } from "lucide-react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { ProductCard } from "@/components/product/ProductCard"
import { StepTrigger } from "@/components/product/StepTrigger"
import { StepNextButton } from "@/components/product/StepNextButton"
import { PlanCard } from "@/components/plan/PlanCard"
import { Cart } from "@/components/cart/Cart"
import {
  allPlans,
  allProducts,
  getNextStep,
  getProductCount,
  itemKey,
  stepTitles,
  useBundleStore,
} from "@/store/bundle-store"
import type { StepId } from "@/types/product"

const cardGridClasses =
  "grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-2 [&>:last-child:nth-child(odd)]:2xl:col-span-2 [&>:last-child:nth-child(odd)]:2xl:mx-auto [&>:last-child:nth-child(odd)]:2xl:w-1/2 "

const planGridClasses =
  "grid grid-cols-1 items-stretch gap-4 lg:grid-cols-2 2xl:grid-cols-1"

const cameraProducts = allProducts.filter((product) => product.step === "cameras")
const sensorProducts = allProducts.filter((product) => product.step === "sensors")
const accessoryProducts = allProducts.filter((product) => product.step === "protection")

export function App() {
  const { counts, openStep, setOpenStep, load } = useBundleStore()

  useEffect(() => {
    load()
  }, [load])

  function countSelected(products: typeof allProducts) {
    return products.filter((product) => getProductCount(counts, product) > 0).length
  }

  const camerasSelected = countSelected(cameraProducts)
  const planSelected = allPlans.filter((plan) => (counts[itemKey(plan.id, "_default")] ?? 0) > 0).length
  const sensorsSelected = countSelected(sensorProducts)
  const protectionSelected = countSelected(accessoryProducts)

  function goToNextStep(current: StepId) {
    const next = getNextStep(current)
    if (next) setOpenStep(next)
  }

  return (
    <main className="py-10">
      <div className="container">
        <h1 className="md:hidden text-center text-3xl font-bold mb-5">Let’s get started!</h1>
        <div className="grid grid-cols-12 gap-5">
          <div aria-label="Products, Plans, and Sensors" className="col-span-12 2xl:col-span-8">
            <Accordion
              type="single"
              collapsible
              value={openStep}
              onValueChange={(value) => setOpenStep(value as StepId | "")}
            >
              <AccordionItem className="border-none" value="cameras">
                <AccordionTrigger className="m-0 mb-[-1px] py-0">
                  <StepTrigger
                    step={1}
                    icon={<Camera className="size-6 text-[#6F7882]" />}
                    title={stepTitles.cameras}
                    selected={camerasSelected}
                  />
                </AccordionTrigger>
                <AccordionContent className="bg-[#EDF4FF] p-4 sm:p-5 rounded-b-[10px]">
                  <div className={cardGridClasses}>
                    {cameraProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  <StepNextButton
                    label={`Next: ${stepTitles.plan}`}
                    onClick={() => goToNextStep("cameras")}
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem className="border-none" value="plan">
                <AccordionTrigger className="m-0 mb-[-1px] py-0">
                  <StepTrigger
                    step={2}
                    icon={<Shield className="size-6 text-[#6F7882]" />}
                    title={stepTitles.plan}
                    selected={planSelected}
                  />
                </AccordionTrigger>
                <AccordionContent className="bg-[#EDF4FF] p-4 sm:p-5 rounded-b-[10px]">
                  <div className={planGridClasses}>
                    {allPlans.map((plan) => (
                      <PlanCard key={plan.id} plan={plan} />
                    ))}
                  </div>
                  <StepNextButton
                    label={`Next: ${stepTitles.sensors}`}
                    onClick={() => goToNextStep("plan")}
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem className="border-none" value="sensors">
                <AccordionTrigger className="m-0 mb-[-1px] py-0">
                  <StepTrigger
                    step={3}
                    icon={<Radio className="size-6 text-[#6F7882]" />}
                    title={stepTitles.sensors}
                    selected={sensorsSelected}
                  />
                </AccordionTrigger>
                <AccordionContent className="bg-[#EDF4FF] p-4 sm:p-5 rounded-b-[10px]">
                  <div className={cardGridClasses}>
                    {sensorProducts.map((sensor) => (
                      <ProductCard key={sensor.id} product={sensor} />
                    ))}
                  </div>
                  <StepNextButton
                    label={`Next: ${stepTitles.protection}`}
                    onClick={() => goToNextStep("sensors")}
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem className="border-none" value="protection">
                <AccordionTrigger className="m-0 mb-[-1px] py-0">
                  <StepTrigger
                    step={4}
                    icon={<Grid3x3 className="size-6 text-[#6F7882]" />}
                    title={stepTitles.protection}
                    selected={protectionSelected}
                  />
                </AccordionTrigger>
                <AccordionContent className="bg-[#EDF4FF] p-4 sm:p-5 rounded-b-[10px]">
                  <div className={cardGridClasses}>
                    {accessoryProducts.map((accessory) => (
                      <ProductCard key={accessory.id} product={accessory} />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div aria-label="Cart" className="col-span-12 2xl:col-span-4">
            <Cart />
          </div>
        </div>
      </div>
    </main>
  )
}

export default App
