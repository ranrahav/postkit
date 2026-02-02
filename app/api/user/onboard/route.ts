import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const data = await req.json()

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        role: data.role,
        companyName: data.companyName,
        targetAudience: data.targetAudience,
        postGoal: data.postGoal,
        frequency: data.frequency,
        onboarded: true,
      },
    })

    return NextResponse.json({ success: true, user })
  } catch (error) {
    console.error("Onboarding error:", error)
    return NextResponse.json(
      { error: "Failed to complete onboarding" },
      { status: 500 }
    )
  }
}
