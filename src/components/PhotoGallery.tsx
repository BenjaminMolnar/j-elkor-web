import { useState } from 'react'
import Lightbox from './Lightbox'
import SectionBadge from './SectionBadge'

interface PhotoGalleryProps {
  title: string
  images?: string[]
  count?: number
}

const MAX_PER_ROW = 6

function chunk<T>(items: T[], size: number): T[][] {
  const rows: T[][] = []
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size))
  }
  return rows
}

const TILE_CLASS = 'aspect-square w-32 object-cover sm:w-40 md:w-48'
const PLACEHOLDER_TILE_CLASS = 'aspect-square w-32 bg-gray-200 sm:w-40 md:w-48'

function PhotoGallery({ title, images, count = 5 }: PhotoGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <SectionBadge>{title}</SectionBadge>

      <div className="mt-16 flex flex-col items-center gap-4 px-8 md:px-16">
        {images
          ? chunk(images, MAX_PER_ROW).map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="flex flex-wrap justify-center gap-4"
              >
                {row.map((src, i) => {
                  const globalIndex = rowIndex * MAX_PER_ROW + i
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setOpenIndex(globalIndex)}
                    >
                      <img src={src} alt="" className={TILE_CLASS} />
                    </button>
                  )
                })}
              </div>
            ))
          : chunk(Array.from({ length: count }, (_, i) => i), MAX_PER_ROW).map(
              (row, rowIndex) => (
                <div
                  key={rowIndex}
                  className="flex flex-wrap justify-center gap-4"
                >
                  {row.map((index) => (
                    <div key={index} className={PLACEHOLDER_TILE_CLASS} />
                  ))}
                </div>
              ),
            )}
      </div>

      {images && openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  )
}

export default PhotoGallery
