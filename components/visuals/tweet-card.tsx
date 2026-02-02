"use client"

interface TweetCardProps {
  text: string
  author: string
  handle: string
}

export function TweetCard({ text, author, handle }: TweetCardProps) {
  return (
    <div
      id="tweet-visual"
      className="w-[1200px] h-[630px] bg-white p-16 flex items-center justify-center"
    >
      <div className="max-w-3xl border border-gray-200 rounded-2xl p-12 shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gray-300" />
          <div>
            <div className="font-bold text-2xl">{author}</div>
            <div className="text-gray-500 text-xl">@{handle}</div>
          </div>
        </div>
        <div className="text-3xl leading-relaxed text-gray-900">{text}</div>
      </div>
    </div>
  )
}
