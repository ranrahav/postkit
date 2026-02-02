import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { generatePostText } from "@/lib/llm-service"
import { generateVisual, type VisualType } from "@/lib/visual-service"

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { rawInput, length, keepOriginal } = await req.json()

    const generatedText = await generatePostText({
      userId: session.user.id,
      rawInput,
      length,
      keepOriginal,
    })

    const visualType: VisualType = "quote"
    let visualUrl: string | undefined

    try {
      console.log("Generating visual for post...")
      visualUrl = await generateVisual({
        type: visualType,
        content: generatedText,
      })
      console.log("Visual generated:", visualUrl ? `${visualUrl.substring(0, 50)}...` : "empty")
    } catch (error) {
      console.error("Visual generation error:", error)
    }

    const post = await prisma.post.create({
      data: {
        userId: session.user.id,
        rawInput,
        generatedText,
        visualType,
        visualUrl,
        length,
        keepOriginal,
      },
    })

    return NextResponse.json({
      postId: post.id,
      generatedText: post.generatedText,
      visualType: post.visualType,
      visualUrl: post.visualUrl,
    })
  } catch (error) {
    console.error("Post generation error:", error)
    
    let errorMessage = "Failed to generate post. Please try again."
    
    if (error instanceof Error) {
      if (error.message.includes("credits") || error.message.includes("402")) {
        errorMessage = "Insufficient OpenRouter credits. Please add credits at openrouter.ai/settings/credits"
      } else if (error.message.includes("OpenRouter API error")) {
        errorMessage = "AI service error. Please try again or contact support."
      }
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}
