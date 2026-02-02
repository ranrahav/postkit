import { toPng } from "html-to-image"

export type VisualType = "quote" | "carousel" | "tweet" | "image"

interface GenerateVisualOptions {
  type: VisualType
  content: string
  metadata?: Record<string, any>
}

export async function generateVisual(options: GenerateVisualOptions): Promise<string> {
  const { type, content, metadata } = options

  switch (type) {
    case "image":
      return await generateAIImage(content)
    case "quote":
      return generateQuoteCard(content)
    case "carousel":
    case "tweet":
      return generateQuoteCard(content)
    default:
      throw new Error(`Unsupported visual type: ${type}`)
  }
}

function generateQuoteCard(text: string): string {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0)
  const quoteText = sentences[0]?.trim() || text.substring(0, 150)
  
  const canvas = createCanvas(1200, 630)
  const ctx = canvas.getContext('2d')
  
  if (!ctx) {
    throw new Error('Could not get canvas context')
  }

  ctx.fillStyle = '#F5F5F7'
  ctx.fillRect(0, 0, 1200, 630)

  ctx.fillStyle = '#000000'
  ctx.font = 'bold 52px Arial, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const maxWidth = 1000
  const lineHeight = 70
  const words = quoteText.split(' ')
  const lines: string[] = []
  let currentLine = ''

  words.forEach(word => {
    const testLine = currentLine + word + ' '
    const metrics = ctx.measureText(testLine)
    if (metrics.width > maxWidth && currentLine !== '') {
      lines.push(currentLine)
      currentLine = word + ' '
    } else {
      currentLine = testLine
    }
  })
  if (currentLine.trim()) {
    lines.push(currentLine)
  }

  const totalHeight = lines.length * lineHeight
  const startY = (630 - totalHeight) / 2 + lineHeight / 2
  
  lines.forEach((line, i) => {
    ctx.fillText(line.trim(), 600, startY + (i * lineHeight))
  })

  return canvas.toDataURL('image/png')
}

function createCanvas(width: number, height: number) {
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    return canvas
  }
  
  try {
    const { createCanvas: nodeCreateCanvas } = require('canvas')
    return nodeCreateCanvas(width, height)
  } catch (e) {
    throw new Error('Canvas not available in this environment')
  }
}

async function generateAIImage(prompt: string): Promise<string> {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/stabilityai/stable-diffusion-xl-base-1.0`,
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: `Professional, minimalist, abstract: ${prompt}. High quality, clean composition.`,
      }),
    }
  )

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Cloudflare AI error: ${error}`)
  }

  const blob = await response.blob()
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

export async function captureComponentAsImage(elementId: string): Promise<string> {
  const element = document.getElementById(elementId)
  if (!element) {
    throw new Error(`Element with id ${elementId} not found`)
  }

  const dataUrl = await toPng(element, {
    quality: 1,
    pixelRatio: 2,
  })

  return dataUrl
}
