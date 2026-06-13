const PHOTOS = [
  '/gallery1.webp',
  '/uni.webp',
  '/gallery-new.webp',
  '/gallery2.webp',
  '/seafood.webp',
  '/gallery3.webp',
  '/sushi.webp',
  '/img41.webp',
  '/gallery4.webp',
  '/table-setting.webp',
  '/gallery5.webp',
  '/gallery6.webp',
]

export default function Gallery() {
  return (
    <div className="min-h-screen bg-white">

      {/* HEADER */}
      <div className="pt-40 pb-16 text-center px-6">
        <p className="text-[#B8976A] text-[10px] tracking-[0.5em] uppercase mb-5">Yoshino 吉野</p>
        <h1 className="font-serif font-light text-stone-900" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
          Gallery
        </h1>
      </div>

      {/* GRID */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
          {PHOTOS.map((src, i) => (
            <div key={i} className="overflow-hidden bg-stone-50" style={{ aspectRatio: '1/1' }}>
              <img
                src={src}
                alt=""
                loading={i < 4 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover hover:scale-[1.05] transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
