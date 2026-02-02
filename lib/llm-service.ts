import { prisma } from "./prisma"

interface UserProfile {
  role: string
  companyName: string
  targetAudience: string
  postGoal: string
}

interface GeneratePostOptions {
  userId: string
  rawInput: string
  length: "Short" | "Medium" | "Long"
  keepOriginal: boolean
}

const LENGTH_TOKENS = {
  Short: "150-200 words",
  Medium: "300-400 words",
  Long: "500-700 words",
}

export async function generatePostText(options: GeneratePostOptions): Promise<string> {
  const { userId, rawInput, length, keepOriginal } = options

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      role: true,
      companyName: true,
      targetAudience: true,
      postGoal: true,
    },
  })

  if (!user || !user.role || !user.companyName || !user.targetAudience || !user.postGoal) {
    throw new Error("User profile incomplete. Please complete onboarding.")
  }

  const systemPrompt = buildSystemPrompt(user as UserProfile, length, keepOriginal)

  const maxTokens = length === "Short" ? 300 : length === "Medium" ? 600 : 1000

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXTAUTH_URL || "http://localhost:3000",
    },
    body: JSON.stringify({
      model: "anthropic/claude-3.5-sonnet",
      max_tokens: maxTokens,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: rawInput },
      ],
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`OpenRouter API error: ${error}`)
  }

  const data = await response.json()
  return data.choices[0]?.message?.content || ""
}

function buildSystemPrompt(
  profile: UserProfile,
  length: "Short" | "Medium" | "Long",
  keepOriginal: boolean
): string {
  const lengthGuidance = LENGTH_TOKENS[length]

  return `You are a professional LinkedIn content writer creating posts for a ${profile.role} at ${profile.companyName}.

TARGET AUDIENCE: ${profile.targetAudience}
POST GOAL: ${profile.postGoal}

TONE & STYLE:
- Professional but human and approachable
- Authentic voice, not corporate jargon
- Conversational yet authoritative
- Use "I" and personal experiences when relevant

FORMATTING RULES:
- Target length: ${lengthGuidance}
- Use line breaks for readability (2-3 sentence paragraphs max)
- Start with a hook that grabs attention
- End with a question or call-to-action when appropriate
- NO hashtags unless specifically requested
- NO emojis unless they add genuine value

${keepOriginal ? "IMPORTANT: Keep the user's original phrasing and key points intact. Only enhance clarity, structure, and flow." : "IMPORTANT: Transform the raw idea into a polished, engaging post. You have creative freedom to restructure and enhance."}

OUTPUT: Return ONLY the LinkedIn post text, no meta-commentary.`
}
