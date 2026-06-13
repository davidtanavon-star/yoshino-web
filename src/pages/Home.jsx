import { Link } from 'react-router-dom'

const STORY = [
  {
    img: '/s1.webp',
    imgSide: 'right',
    eyebrow: 'The Name',
    title: 'Yoshino\n吉野',
    body: 'Yoshino is an ancient mountainous region in Nara, Japan — revered for centuries through poetry, season, and silence.\n\nThe name carries the spirit of impermanence and beauty. We bring that same reverence to every ingredient, every cut, every moment at the counter.',
  },
  {
    img: '/img41.webp',
    imgSide: 'left',
    eyebrow: 'The Counter',
    title: 'The Hinoki\nCounter',
    body: 'Yoshino sits beside a serene private pool at Marriott Executive Apartments, Sukhumvit 49 — a setting of quiet beauty, removed from the pace of the city.\n\nThe counter is crafted from pristine hinoki cypress — a wood chosen for its warmth, its subtle fragrance, and its deep roots in Japanese bathing and dining culture. Seats are few. The space is intimate.\n\nBeyond the counter, the still water of the pool catches the evening light. It is a view that asks you to slow down — and simply be present.',
  },
  {
    img: '/seafood.webp',
    imgPos: 'center 60%',
    imgSide: 'right',
    eyebrow: 'The Ingredients',
    title: 'Direct from\nToyosu',
    body: 'We source exclusively from Toyosu Market, Tokyo — the world\'s most celebrated wholesale fish market.\n\nBluefin tuna. Hokkaido uni. Live Ise lobster. Seasonal fish flown in fresh, prepared only on the day. Nothing prepared in advance. Nothing compromised.',
  },
  {
    img: '/chef-hands.webp',
    imgSide: 'left',
    eyebrow: 'The Chef',
    title: 'Masahiro\nHayashi',
    body: 'Chef Masahiro Hayashi brings over a decade of rigorous training from Japan\'s most demanding kitchens.\n\nEvery nigiri is pressed with the exact warmth of the palm. Every temperature, every rest, every season — considered with precision and quiet intention.\n\nAt Yoshino, the chef does not simply cook. He listens — to the fish, to the season, to you.',
  },
]

export default function Home() {
  return (
    <div className="bg-white">

      {/* ── HERO ── */}
      <section className="relative h-screen overflow-hidden">
        <img src="/hero.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-white/50 text-[10px] tracking-[0.55em] uppercase mb-10">Omakase · Bangkok</p>
          <img
            src="/logo.png"
            alt="Yoshino 吉野"
            className="w-36 md:w-52 mb-10"
            style={{ filter: 'invert(1) brightness(2)' }}
          />
          <div className="w-8 h-px bg-white/25 mb-10" />
          <p className="text-white/50 text-[10px] tracking-[0.4em] uppercase mb-14">Sukhumvit 49</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/reserve"
              className="bg-white text-stone-900 text-[11px] tracking-[0.3em] uppercase font-light px-12 py-4 hover:bg-[#B8976A] hover:text-white transition-all duration-300">
              Reserve a Table
            </Link>
            <Link to="/menu"
              className="border border-white/40 text-white text-[11px] tracking-[0.3em] uppercase font-light px-12 py-4 hover:border-white/80 transition-all duration-300">
              View Menu
            </Link>
          </div>
        </div>
        {/* Scroll hint */}
        <div className="absolute bottom-8 inset-x-0 flex justify-center">
          <div className="flex flex-col items-center gap-2 opacity-40">
            <span className="text-white text-[9px] tracking-[0.4em] uppercase">Scroll</span>
            <div className="w-px h-8 bg-white/60" />
          </div>
        </div>
      </section>

      {/* ── OPENING STATEMENT ── */}
      <section className="py-28 md:py-40 px-6 text-center bg-white">
        <p className="text-[#B8976A] text-[10px] tracking-[0.5em] uppercase mb-10">Sushi Yoshino 吉野</p>
        <h2 className="font-serif font-light text-stone-800 leading-tight mb-10 max-w-2xl mx-auto"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}>
          An experience designed<br />around a single moment —<br />yours.
        </h2>
        <div className="w-8 h-px bg-[#B8976A]/40 mx-auto mb-10" />
        <p className="text-stone-600 font-light text-base leading-9 max-w-lg mx-auto">
          Yoshino is a private omakase counter in Bangkok. Intimate. Unhurried. A meal guided entirely by the chef, built around what is finest today.
        </p>
      </section>

      {/* ── STORY SECTIONS ── */}
      {STORY.map((s, i) => (
        <section key={i} className={`flex flex-col ${s.imgSide === 'left' ? 'md:flex-row-reverse' : 'md:flex-row'}`}>

          {/* Image */}
          <div className="md:w-1/2 overflow-hidden" style={{ minHeight: '520px' }}>
            <img
              src={s.img}
              alt=""
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-1000"
              loading="lazy"
              style={{ minHeight: '520px', objectPosition: s.imgPos || 'center' }}
            />
          </div>

          {/* Text */}
          <div className="md:w-1/2 flex items-center px-8 md:px-16 lg:px-24 py-20 bg-white">
            <div className="max-w-sm">
              <p className="text-[#B8976A] text-[10px] tracking-[0.5em] uppercase mb-8">{s.eyebrow}</p>
              <h3 className="font-serif font-light text-stone-800 leading-tight mb-8 whitespace-pre-line"
                style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
                {s.title}
              </h3>
              <div className="w-6 h-px bg-stone-300 mb-8" />
              <p className="text-stone-600 font-light text-sm leading-8 whitespace-pre-line">
                {s.body}
              </p>
            </div>
          </div>
        </section>
      ))}

      {/* ── CLOSING CTA ── */}
      <section className="relative py-36 md:py-48 overflow-hidden">
        <img src="/gallery1.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative text-center px-6">
          <p className="text-white/50 text-[10px] tracking-[0.5em] uppercase mb-8">Now Accepting Reservations</p>
          <h2 className="font-serif font-light text-white mb-10" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
            Join Us at the Counter
          </h2>
          <div className="w-8 h-px bg-white/25 mx-auto mb-10" />
          <Link to="/reserve"
            className="inline-block bg-white text-stone-900 text-[11px] tracking-[0.3em] uppercase font-light px-14 py-4 hover:bg-[#B8976A] hover:text-white transition-all duration-300">
            Reserve
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-stone-200 py-16 text-center">
        <p className="text-stone-500 text-[11px] tracking-[0.3em] uppercase mb-2">Marriott Executive Apartments · Sukhumvit 49 · Bangkok</p>
        <p className="text-stone-400 text-xs mt-4">© 2026 Sushi Yoshino. All rights reserved.</p>
      </footer>

    </div>
  )
}
