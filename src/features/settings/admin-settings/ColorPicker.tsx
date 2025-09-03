import { useState, useRef, useEffect } from "react"
import { HexColorPicker } from "react-colorful"
import { ChevronDown } from "lucide-react"

type ColorPickerProps = {
  color: string
  onChange: (color: string) => void
}

export default function ColorPicker({ color, onChange }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const pickerRef = useRef<HTMLDivElement>(null)

  // Handle clicking outside to close the picker
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div className="relative" ref={pickerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-2 pr-3  border rounded-lg focus:outline-none h-[35px]"
      >
        <div className="w-[50px] h-full rounded-l-lg" style={{ backgroundColor: color }} />
        <span className="flex-1 text-left text-[14px]"># {color.slice(1).toUpperCase()}</span>
        <ChevronDown className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-2 p-4 bg-white rounded-lg shadow-lg border">
          <div className="custom-color-picker w-full">
            <HexColorPicker color={color} onChange={onChange} />
          </div>

          <div className="flex items-center justify-between mt-3 text-[14px] text-gray-600 w-full">
            <span># {color.slice(1).toUpperCase()}</span>
            <span>100%</span>
          </div>
        </div>
      )}
    </div>
  )
}

