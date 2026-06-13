import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Gallery from './pages/Gallery'
import Reserve from './pages/Reserve'

const LINKS = [
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reserve', to: '/reserve' },
]

function Nav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const isHome = pathname === '/'

  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const transparent = isHome && !scrolled

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      transparent ? 'bg-transparent' : 'bg-white/96 backdrop-blur-sm border-b border-stone-200'
    }`}>
      <div className="max-w-screen-xl mx-auto px-6 md:px-16 h-18 flex items-center justify-between" style={{ height: '72px' }}>

        {/* LOGO — larger & more prominent */}
        <NavLink to="/" className="flex-shrink-0">
          <img
            src="/logo.png"
            alt="Yoshino 吉野"
            className="w-auto transition-all duration-500"
            style={{
              height: transparent ? '68px' : '52px',
              filter: transparent ? 'invert(1) brightness(2)' : 'none',
            }}
          />
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {LINKS.map(l => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) =>
              `text-[11px] tracking-[0.3em] uppercase font-light transition-colors duration-300 ${
                isActive
                  ? 'text-[#B8976A]'
                  : transparent
                    ? 'text-white/80 hover:text-white'
                    : 'text-stone-600 hover:text-stone-900'
              }`
            }>{l.label}</NavLink>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(v => !v)}
          className={`md:hidden flex flex-col gap-[5px] py-1 ${transparent ? 'text-white' : 'text-stone-700'}`}
        >
          <span className={`block w-6 h-px bg-current transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`block w-6 h-px bg-current transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-current transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`md:hidden bg-white overflow-hidden transition-all duration-300 ${open ? 'max-h-60 border-t border-stone-200' : 'max-h-0'}`}>
        <div className="px-8 py-7 space-y-6">
          {LINKS.map(l => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) =>
              `block text-[12px] tracking-[0.3em] uppercase font-light ${isActive ? 'text-[#B8976A]' : 'text-stone-600'}`
            }>{l.label}</NavLink>
          ))}
        </div>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/reserve" element={<Reserve />} />
      </Routes>
    </BrowserRouter>
  )
}
