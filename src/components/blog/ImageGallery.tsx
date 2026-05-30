interface ImageGalleryProps {
  images: string[];
}

/** Shows up to 6 additional images in a responsive grid. */
export default function ImageGallery({ images }: ImageGalleryProps) {
  if (!images || images.length === 0) return null;

  return (
    <section className="mb-10 pt-6 border-t border-white/5">
      <h3 className="text-sm font-semibold text-zinc-400 mb-4">รูปภาพประกอบเพิ่มเติม</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.slice(0, 6).map((url, idx) => (
          <div
            key={idx}
            className="relative h-32 md:h-44 w-full rounded-lg overflow-hidden border border-white/5 bg-zinc-950 group"
          >
            <img
              src={url}
              alt={`ภาพประกอบที่ ${idx + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
