import { Link } from 'react-router-dom'

const COURSES = [
  {
    name: 'Miyabi',
    kanji: '雅',
    label: 'Course I',
    total: '14 Courses',
    price: '4,500',
    img: '/menu1.webp',
    imgPos: 'center 45%',
    items: [
      { name: 'Appetizer',    qty: 1 },
      { name: 'Sashimi',      qty: 1 },
      { name: 'Nigiri Sushi', qty: 8 },
      { name: 'Main Course',  qty: 1 },
      { name: 'Maki Roll',    qty: 1 },
      { name: 'Soup',         qty: 1 },
      { name: 'Dessert',      qty: 1 },
    ],
  },
  {
    name: 'Takumi',
    kanji: '匠',
    label: 'Course II',
    total: '17 Courses',
    price: '8,000',
    img: '/menu2.webp',
    imgPos: 'center center',
    signature: true,
    items: [
      { name: 'Appetizer',    qty: 1 },
      { name: 'Sashimi',      qty: 2 },
      { name: 'Nigiri Sushi', qty: 8 },
      { name: 'Main Course',  qty: 3 },
      { name: 'Temaki',       qty: 1 },
      { name: 'Soup',         qty: 1 },
      { name: 'Dessert',      qty: 1 },
    ],
  },
]

export default function Menu() {
  return (
    <div className="min-h-screen bg-white">

      {/* HEADER */}
      <div className="pt-40 pb-20 text-center px-6">
        <p className="text-[#B8976A] text-[11px] tracking-[0.5em] uppercase mb-5">Omakase</p>
        <h1 className="font-serif font-light text-stone-800" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
          The Menu
        </h1>
      </div>

      {/* INTRO */}
      <div className="max-w-xl mx-auto px-6 pb-16 text-center">
        <p className="text-stone-600 font-light text-sm leading-8">
          Both courses are guided by the same philosophy — the finest ingredients, in season, prepared with care. What distinguishes them is the rarity of what arrives at your counter.
        </p>
        <p className="text-stone-600 font-light text-sm leading-8 mt-4">
          The <span className="font-normal text-stone-800">Miyabi</span> course celebrates the essential beauty of omakase. The <span className="font-normal text-stone-800">Takumi</span> course goes further — featuring premium cuts and rare seasonal ingredients that are available only in limited quantity, sourced directly from Toyosu on the day of service.
        </p>
      </div>

      {/* COURSES */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 pb-28">
        <div className="grid md:grid-cols-2 gap-px bg-stone-200">
          {COURSES.map(c => (
            <div key={c.name} className="bg-white flex flex-col">

              <div className="overflow-hidden" style={{ aspectRatio: '1/1' }}>
                <img
                  src={c.img}
                  alt={c.name}
                  className="w-full h-full object-cover hover:scale-[1.05] transition-transform duration-700"
                  style={{ objectPosition: c.imgPos || 'center' }}
                />
              </div>

              <div className="p-10 flex-1 flex flex-col">
                <p className="text-[11px] tracking-[0.4em] uppercase text-stone-400 mb-5">{c.label}</p>
                <div className="flex items-baseline gap-3 mb-1">
                  <h2 className="font-serif font-light text-stone-800 text-4xl">{c.name}</h2>
                  <span className="font-serif italic text-[#B8976A] text-xl">{c.kanji}</span>
                </div>
                <p className="text-[11px] tracking-[0.4em] uppercase text-stone-400 mb-8">{c.total}</p>

                <div className="flex-1 divide-y divide-stone-100">
                  {c.items.map(item => (
                    <div key={item.name} className="flex items-center justify-between py-3.5">
                      <span className="text-stone-700 text-sm font-light">{item.name}</span>
                      <span className="text-stone-400 text-xs tabular-nums">×{item.qty}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-8 flex items-end justify-between border-t border-stone-100 mt-6">
                  <div>
                    <p className="text-stone-400 text-xs font-light mb-1">Per person</p>
                    <p className="text-stone-800 font-light text-2xl">
                      ฿{c.price}<span className="text-stone-400 text-sm">++</span>
                    </p>
                  </div>
                  <Link to="/reserve"
                    className={`text-[11px] tracking-[0.3em] uppercase font-light px-8 py-3 transition-all duration-300 ${
                      c.signature
                        ? 'bg-stone-900 text-white hover:bg-[#B8976A]'
                        : 'border border-stone-300 text-stone-600 hover:border-[#B8976A] hover:text-[#B8976A]'
                    }`}
                  >
                    Reserve
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-stone-500 text-xs font-light mt-10 tracking-wide">
          All prices subject to 7% VAT and 10% service charge · Please notify dietary restrictions 48 hours prior
        </p>
      </div>
    </div>
  )
}
