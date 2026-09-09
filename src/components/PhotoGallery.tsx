import SectionBadge from './SectionBadge'

interface PhotoGalleryProps {
  title: string
  count?: number
}

function PhotoGallery({ title, count = 5 }: PhotoGalleryProps) {
  return (
    <>
      <SectionBadge>{title}</SectionBadge>

      <div className="mt-16 grid grid-cols-2 gap-4 px-8 sm:grid-cols-3 md:grid-cols-5 md:px-16">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="aspect-square bg-gray-200" />
        ))}
      </div>
    </>
  )
}

export default PhotoGallery
