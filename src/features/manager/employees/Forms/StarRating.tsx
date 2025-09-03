import { Star } from "lucide-react"

type StarRatingProps = {
  rating: number
  onRatingChange?: (rating: number) => void
  readOnly?: boolean
}

export default function StarRating({ rating, onRatingChange, readOnly = false }: StarRatingProps) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => !readOnly && onRatingChange?.(star)}
          className={`${readOnly ? "cursor-default" : "cursor-pointer"}`}
          disabled={readOnly}
          aria-label={`${star} star${star !== 1 ? "s" : ""}`}
        >
          <Star size={20} className={`${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
        </button>
      ))}
    </div>
  )
}

