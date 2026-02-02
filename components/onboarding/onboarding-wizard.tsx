"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react"

interface OnboardingData {
  role: string
  companyName: string
  targetAudience: string
  postGoal: string
  frequency: number
}

interface OnboardingWizardProps {
  onComplete: (data: OnboardingData) => void
}

const steps = [
  {
    title: "What's your role?",
    subtitle: "Help us understand your professional position",
    field: "role" as const,
    placeholder: "e.g., VP of Sales, Founder, Product Manager",
  },
  {
    title: "Where do you work?",
    subtitle: "Your company or organization",
    field: "companyName" as const,
    placeholder: "e.g., Acme Corp, Self-employed",
  },
  {
    title: "Who's your audience?",
    subtitle: "Who do you want to reach on LinkedIn?",
    field: "targetAudience" as const,
    placeholder: "e.g., Investors, Peers, Potential Customers",
  },
  {
    title: "What's your goal?",
    subtitle: "What do you want to achieve with your posts?",
    field: "postGoal" as const,
    placeholder: "e.g., Lead Generation, Build Authority, Hiring",
  },
]

export function OnboardingWizard({ onComplete }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [data, setData] = useState<OnboardingData>({
    role: "",
    companyName: "",
    targetAudience: "",
    postGoal: "",
    frequency: 3,
  })

  const currentStepData = steps[currentStep]
  const isLastStep = currentStep === steps.length
  const canProceed = currentStepData ? data[currentStepData.field].trim() !== "" : true

  const handleNext = () => {
    if (isLastStep) {
      onComplete(data)
    } else {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1))
  }

  const updateField = (field: keyof OnboardingData, value: string | number) => {
    setData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-black rounded-2xl mb-6"
          >
            <Sparkles className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Welcome to Postkit</h1>
          <p className="text-gray-600 text-lg">Let's personalize your content studio</p>
        </div>

        <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-lg p-8 md:p-12 border border-gray-200">
          <div className="mb-8">
            <div className="flex gap-2 mb-8">
              {steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1 flex-1 rounded-full transition-all ${
                    idx <= currentStep ? "bg-black" : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {currentStep < steps.length ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-2">{currentStepData.title}</h2>
                  <p className="text-gray-600">{currentStepData.subtitle}</p>
                </div>

                <div className="space-y-4">
                  <Input
                    value={data[currentStepData.field] as string}
                    onChange={(e) => updateField(currentStepData.field, e.target.value)}
                    placeholder={currentStepData.placeholder}
                    className="text-lg h-14 border-gray-300 focus:border-black"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && canProceed) {
                        handleNext()
                      }
                    }}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="frequency"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-2">How often will you post?</h2>
                  <p className="text-gray-600">Choose your weekly posting frequency</p>
                </div>

                <div className="space-y-4">
                  <Select
                    value={data.frequency.toString()}
                    onValueChange={(value) => updateField("frequency", parseInt(value))}
                  >
                    <SelectTrigger className="text-lg h-14 border-gray-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} {num === 1 ? "post" : "posts"} per week
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-4 mt-12">
            {currentStep > 0 && (
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex-1"
                size="lg"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            <Button
              onClick={handleNext}
              disabled={!canProceed && !isLastStep}
              className="flex-1"
              size="lg"
            >
              {isLastStep ? "Complete Setup" : "Continue"}
              {!isLastStep && <ArrowRight className="w-4 h-4 ml-2" />}
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
