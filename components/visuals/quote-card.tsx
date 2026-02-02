"use client"

interface QuoteCardProps {
  quote: string
  author?: string
}

export function QuoteCard({ quote, author }: QuoteCardProps) {
  return (
    <div
      id="quote-visual"
      className="w-[1200px] h-[630px] bg-gradient-to-br from-gray-50 to-white p-16 flex flex-col justify-center items-center"
    >
      <div className="max-w-4xl">
        <div className="text-6xl font-bold leading-tight text-black mb-8">
          "{quote}"
        </div>
        {author && (
          <div className="text-2xl text-gray-600 font-medium">— {author}</div>
        )}
      </div>
    </div>
  )
}
