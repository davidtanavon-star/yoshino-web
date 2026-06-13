const PHOTOS = [
  '/gallery1.jpg',
  '/uni.jpg',
  '/chef-hands.jpg',
  '/gallery2.jpg',
  '/seafood.jpg',
  '/gallery3.jpg',
  '/sushi.jpg',
  '/img41.jpg',
  '/gallery4.jpg',
  '/table-setting.jpg',
  '/gallery5.jpg',
  '/gallery6.jpg',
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
                className="w-full h-full object-cover hover:scale-[1.05] transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
