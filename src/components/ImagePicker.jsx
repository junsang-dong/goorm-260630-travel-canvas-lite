import { cn } from '../lib/utils'
import { Check } from 'lucide-react'

export default function ImagePicker({ images, selected, onSelect }) {
  if (!images?.length) return null

  return (
    <div className="grid grid-cols-3 gap-2">
      {images.map((img) => {
        const isSelected = selected?.id === img.id
        return (
          <button
            key={img.id}
            onClick={() => onSelect(img)}
            className={cn(
              'relative aspect-video rounded-xl overflow-hidden ring-2 transition-all duration-150',
              isSelected ? 'ring-canvas-700 scale-[1.02]' : 'ring-transparent hover:ring-canvas-300',
            )}
          >
            <img src={img.thumb} alt={img.alt} className="w-full h-full object-cover" />
            {isSelected && (
              <div className="absolute inset-0 bg-canvas-800/30 flex items-center justify-center">
                <div className="bg-white rounded-full p-1">
                  <Check size={14} className="text-canvas-800" />
                </div>
              </div>
            )}
            <div className="absolute bottom-0 inset-x-0 bg-black/40 px-1.5 py-0.5">
              <p className="text-white text-[10px] truncate">{img.photographer}</p>
            </div>
          </button>
        )
      })}
    </div>
  )
}
