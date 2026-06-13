import { MapPin, Mail, Phone, MessageCircle, Car, Clock } from 'lucide-react'

export default function Reserve() {
  return (
    <div className="min-h-screen bg-white">

      {/* HEADER */}
      <div className="pt-40 pb-16 text-center px-6">
        <p className="text-[#B8976A] text-[11px] tracking-[0.5em] uppercase mb-5">Yoshino 吉野</p>
        <h1 className="font-serif font-light text-stone-800" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
          Reserve
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 pb-28 grid md:grid-cols-2 gap-16 md:gap-24">

        {/* LEFT — Contact */}
        <div className="space-y-12">

          {/* Seating */}
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-stone-500 mb-5 flex items-center gap-3">
              <Clock size={12} className="text-[#B8976A]" /> Seating Times
            </p>
            <div className="flex gap-3">
              {['12:00', '17:00', '19:30'].map(t => (
                <div key={t} className="border border-stone-200 px-5 py-3">
                  <span className="text-stone-700 text-sm font-light tracking-widest">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-stone-100" />

          {/* LINE */}
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-stone-500 mb-5 flex items-center gap-3">
              <MessageCircle size={12} className="text-[#B8976A]" /> LINE Official
            </p>
            <p className="text-stone-800 text-base font-light mb-1">@yoshino.bkk</p>
            <p className="text-[#B8976A] text-xs tracking-[0.15em] uppercase font-light mb-6">Main reservation channel</p>
            <a href="https://lin.ee/8umNZgn" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-stone-900 text-white text-[11px] tracking-[0.3em] uppercase font-light px-8 py-3.5 hover:bg-[#B8976A] transition-all duration-300">
              <MessageCircle size={12} /> Add on LINE
            </a>
          </div>

          <div className="h-px bg-stone-100" />

          {/* Tel */}
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-stone-500 mb-5 flex items-center gap-3">
              <Phone size={12} className="text-[#B8976A]" /> Telephone
            </p>
            <a href="tel:0988222366" className="text-stone-700 text-base font-light hover:text-[#B8976A] transition-colors">
              098-822-2366
            </a>
          </div>

          <div className="h-px bg-stone-100" />

          {/* Email */}
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-stone-500 mb-5 flex items-center gap-3">
              <Mail size={12} className="text-[#B8976A]" /> Email
            </p>
            <a href="mailto:sushiyoshino.bkk@gmail.com" className="text-stone-700 text-base font-light hover:text-[#B8976A] transition-colors">
              sushiyoshino.bkk@gmail.com
            </a>
          </div>

          <div className="h-px bg-stone-100" />

          {/* Location */}
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-stone-500 mb-5 flex items-center gap-3">
              <MapPin size={12} className="text-[#B8976A]" /> Location
            </p>
            <p className="text-stone-700 text-sm font-light leading-7 mb-5">
              Marriott Executive Apartments<br />
              Bangkok Townhall, Sukhumvit 49<br />
              <span className="text-stone-500 text-xs">Located right next to the swimming pool</span>
            </p>
            <a href="https://maps.app.goo.gl/dyHEmTs1Mk9PxbmW8" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase font-light text-[#B8976A] hover:text-stone-800 border-b border-[#B8976A]/40 hover:border-stone-400 pb-0.5 transition-all duration-300">
              <MapPin size={10} /> Open in Maps
            </a>
          </div>

          <div className="h-px bg-stone-100" />

          {/* Parking */}
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-stone-500 mb-5 flex items-center gap-3">
              <Car size={12} className="text-[#B8976A]" /> Parking
            </p>
            <p className="text-stone-700 text-sm font-light leading-7">
              Free parking & valet at Marriott parking building<br />
              <span className="text-stone-500 text-xs">Complimentary for the first 3 hours</span>
            </p>
          </div>

        </div>

        {/* RIGHT — Map + notes */}
        <div className="space-y-5">
          <div className="overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <iframe
              src="https://maps.google.com/maps?q=Marriott+Executive+Apartments+Bangkok+Sukhumvit+49&output=embed"
              width="100%" height="100%"
              style={{ border: 0, filter: 'grayscale(80%) contrast(1.05)', display: 'block' }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Yoshino Location"
            />
          </div>
          <div className="border-l-2 border-[#B8976A]/40 pl-5 py-1">
            <p className="text-stone-600 text-sm font-light leading-7">
              Please arrive <strong className="font-medium text-stone-800">5–10 minutes early</strong> to enjoy the full omakase experience from the first course.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}
