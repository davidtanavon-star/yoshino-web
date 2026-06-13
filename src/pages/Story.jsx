const SECTIONS = [
  {
    bg: '/s1.jpg',
    position: 'object-center',
    overlay: 'bg-charcoal/40',
    eyebrow: 'The Name',
    title: 'Yoshino',
    kanji: '吉野',
    body: 'An ancient mountainous region in Nara, Japan — celebrated for its\ncherry blossoms and centuries of poetic reverence.\n\nWe carry that spirit to every plate.',
    align: 'center',
    num: '01',
  },
  {
    bg: '/img41.jpg',
    position: 'object-center',
    overlay: 'bg-charcoal/65',
    eyebrow: 'The Setting',
    title: 'At the Hinoki\nCounter',
    body: 'Seated at the pristine hinoki counter, Yoshino invites you to an exclusive\nenclave removed from the city\'s pace.\n\nTucked beside the private pool at Marriott Executive Apartments,\nit is an atmosphere crafted for the few under the Bangkok evening air.',
    align: 'center',
    num: '02',
  },
  {
    bg: '/gallery1.jpg',
    position: 'object-center',
    overlay: 'bg-charcoal/55',
    eyebrow: 'The Chef',
    title: 'Masahiro\nHayashi',
    body: 'Chef Masahiro Hayashi brings over a decade of rigorous training\nin Japan\'s most demanding kitchens.\n\nEvery cut. Every temperature.\nEvery moment of rest — intentional.',
    align: 'left',
    num: '03',
  },
  {
    bg: '/seafood.jpg',
    position: 'object-center',
    overlay: 'bg-charcoal/60',
    eyebrow: 'The Ingredients',
    title: 'Direct from\nToyosu',
    body: 'We source only what is in season — flown in from Toyosu Market,\nTokyo\'s world-renowned wholesale fish market.\n\nBluefin tuna. Hokkaido uni. Live Ise lobster.\nNothing prepared in advance.',
    align: 'right',
    num: '04',
  },
]

export default function Story() {
  return (
    <main>
      {SECTIONS.map((s) => (
        <section
          key={s.num}
          className="relative h-screen flex items-center overflow-hidden"
        >
          {/* Background */}
          <img
            src={s.bg}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover ${s.position}`}
          />
          <div className={`absolute inset-0 ${s.overlay}`} />

          {/* Content */}
          <div className={`relative z-10 w-full max-w-6xl mx-auto px-8 md:px-16 ${
            s.align === 'right' ? 'flex justify-end' : ''
          }`}>
            <div className={`${
              s.align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-lg'
            }`}>

              {/* Eyebrow */}
              <div className={`flex items-center gap-4 mb-8 ${s.align === 'center' ? 'justify-center' : ''}`}>
                <span className="text-gold text-xs tracking-widest3 uppercase font-sans font-light">{s.eyebrow}</span>
              </div>

              {/* Title */}
              <h2 className="font-serif text-cream font-light mb-2 whitespace-pre-line leading-none"
                style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
                {s.title}
              </h2>

              {/* Kanji accent */}
              {s.kanji && (
                <p className="font-serif text-gold/80 italic mb-8" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
                  {s.kanji}
                </p>
              )}

              <div className="w-8 h-px bg-gold/70 mb-8 inline-block" />

              {/* Body */}
              <p className="text-cream/90 font-sans font-light leading-loose whitespace-pre-line"
                style={{ fontSize: 'clamp(0.85rem, 1.3vw, 1rem)' }}>
                {s.body}
              </p>
            </div>
          </div>

        </section>
      ))}
    </main>
  )
}
