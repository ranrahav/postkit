"use client"

import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard"

export default function OnboardingPage() {
  const router = useRouter()
  const { update } = useSession()

  const handleComplete = async (data: any) => {
    try {
      const response = await fetch("/api/user/onboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        await update()
        router.push("/studio")
        router.refresh()
      }
    } catch (error) {
      console.error("Onboarding error:", error)
    }
  }

  return <OnboardingWizard onComplete={handleComplete} />
}
