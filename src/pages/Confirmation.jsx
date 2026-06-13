import { Link } from 'react-router-dom'
import { MapPin, Clock, Car } from 'lucide-react'

export default function Confirmation() {
  return (
    <div className="min-h-screen bg-cream font-sans">

      {/* ── TOP NAV ── */}
      <header className="bg-cream/95 backdrop-blur-sm border-b border-cream-dark fixed top-0 left-0 right-0 z-50">
        <nav className="max-w-5xl mx-auto px-8 h-16 flex items-center justify-between">
          <Link to="/">
            <img src="/logo.png" alt="Yoshino" className="h-8 w-auto" style={{ mixBlendMode: 'multiply' }} />
          </Link>
          <div className="flex items-center gap-10">
            {['Story', 'Menu', 'Reserve'].map(l => (
              <Link key={l} to={`/${l.toLowerCase()}`}
                className="text-charcoal text-xs tracking-widest2 uppercase font-light hover:text-gold transition-colors">
                {l}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* ── HERO IMAGE ── */}
      <div className="pt-16">
        <div className="relative h-[40vh] overflow-hidden">
          <img src="/gallery1.jpg" alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-charcoal/20" />
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="max-w-xl mx-auto px-6 pb-24 -mt-8 relative z-10">

        {/* Status badge */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-3 bg-cream border border-gold/40 px-6 py-2.5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-gold inline-block" />
            <span className="text-charcoal text-xs tracking-widest uppercase font-light">Reservation Confirmed</span>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-charcoal font-light mb-3" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
            Thank You
          </h1>
          <p className="text-charcoal text-sm font-light leading-loose">
            We are delighted to confirm your reservation.<br />
            Please find your details below.
          </p>
        </div>

        {/* ── BOOKING CARD ── */}
        <div className="bg-white border border-[#D9D3CA] mb-4">

          {/* Card title */}
          <div className="px-8 py-5 border-b border-[#E8E2D8] flex items-center justify-between">
            <span className="text-charcoal text-xs tracking-widest uppercase font-light">Booking Summary</span>
            <span className="font-serif text-gold italic">吉野</span>
          </div>

          {/* Booking rows */}
          <div className="px-8 py-2 divide-y divide-[#F0EBE3]">
            {[
              { label: 'Guest',    value: 'K.Pleum' },
              { label: 'Date',     value: 'Friday, 13 June 2026' },
              { label: 'Time',     value: '19:30' },
              { label: 'Guests',   value: '2 Persons' },
              { label: 'Course',   value: 'Miyabi 雅 — 14 Courses' },
              { label: 'Deposit',  value: '฿3,000 Paid', gold: true },
              { label: 'Dietary',  value: 'None' },
            ].map(row => (
              <div key={row.label} className="flex items-center justify-between py-3.5">
                <span className="text-charcoal text-xs tracking-widest uppercase font-light w-24 shrink-0">{row.label}</span>
                <span className={`text-sm font-light text-right ${row.gold ? 'text-gold' : 'text-charcoal'}`}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* Confirmed note */}
          <div className="mx-8 mb-6 mt-2 border-l-2 border-gold pl-4 py-1">
            <p className="text-charcoal text-xs font-light leading-relaxed">
              A confirmation has been sent via LINE <span className="text-charcoal font-normal">@yoshino.bkk</span>
            </p>
          </div>
        </div>

        {/* ── PHOTOS (2-up) ── */}
        <div className="grid grid-cols-2 gap-1 mb-4 h-36">
          <div className="overflow-hidden">
            <img src="/gallery2.jpg" alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="overflow-hidden">
            <img src="/gallery6.jpg" alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
        </div>

        {/* ── BEFORE YOU ARRIVE ── */}
        <div className="bg-white border border-[#D9D3CA] mb-12">
          <div className="px-8 py-5 border-b border-[#E8E2D8]">
            <span className="text-charcoal text-xs tracking-widest uppercase font-light">Before You Arrive</span>
          </div>
          <div className="px-8 py-6 space-y-6">
            <div className="flex gap-4">
              <Clock size={13} className="text-gold mt-0.5 shrink-0" />
              <p className="text-charcoal text-sm font-light leading-loose">
                Please arrive <strong className="font-normal">5–10 minutes early</strong> to enjoy the full omakase experience from the first course.
              </p>
            </div>
            <div className="h-px bg-[#F0EBE3]" />
            <div className="flex gap-4">
              <MapPin size={13} className="text-gold mt-0.5 shrink-0" />
              <div>
                <p className="text-charcoal text-sm font-light leading-loose">
                  Marriott Executive Apartments, Bangkok Townhall<br />
                  Sukhumvit 49 — <strong className="font-normal">beside the pool</strong>
                </p>
                <a href="https://maps.app.goo.gl/kwr4GCsmJUvAEg2P6" target="_blank" rel="noreferrer"
                  className="text-gold text-xs tracking-widest uppercase font-light mt-2 inline-block underline underline-offset-4 hover:text-gold-dark transition-colors">
                  Open in Google Maps ↗
                </a>
              </div>
            </div>
            <div className="h-px bg-[#F0EBE3]" />
            <div className="flex gap-4">
              <Car size={13} className="text-gold mt-0.5 shrink-0" />
              <p className="text-charcoal text-sm font-light leading-loose">
                Complimentary valet & parking — <strong className="font-normal">first 3 hours</strong>
              </p>
            </div>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <div className="text-center">
          <p className="text-charcoal text-sm font-light mb-1">We look forward to welcoming you.</p>
          <p className="text-charcoal text-sm font-light mb-8">— Yoshino Management Team</p>

          <div className="flex justify-center gap-3">
            <Link to="/"
              className="border border-charcoal/30 hover:border-gold text-charcoal hover:text-gold text-xs tracking-widest2 uppercase px-8 py-3.5 font-light transition-all duration-300">
              Return Home
            </Link>
            <Link to="/reserve"
              className="bg-gold hover:bg-gold-dark text-cream text-xs tracking-widest2 uppercase px-8 py-3.5 font-light transition-all duration-300">
              New Reservation
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}
