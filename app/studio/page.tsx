"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { Studio } from "@/components/studio/studio"
import { redirect } from "next/navigation"

export default function StudioPage() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (status === "unauthenticated") {
    redirect("/auth/signin")
  }

  if (session?.user && !session.user.onboarded) {
    redirect("/onboarding")
  }

  return <Studio />
}
