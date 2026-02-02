"use client"

interface CarouselCardProps {
  title: string
  items: string[]
  currentSlide: number
}

export function CarouselCard({ title, items, currentSlide }: CarouselCardProps) {
  const item = items[currentSlide] || items[0]

  return (
    <div
      id="carousel-visual"
      className="w-[1200px] h-[630px] bg-black p-16 flex flex-col justify-between"
    >
      <div className="text-white">
        <div className="text-5xl font-bold mb-12">{title}</div>
        <div className="text-3xl leading-relaxed">{item}</div>
      </div>
      <div className="flex gap-2">
        {items.map((_, idx) => (
          <div
            key={idx}
            className={`h-2 rounded-full ${
              idx === currentSlide ? "bg-white w-12" : "bg-gray-600 w-2"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
