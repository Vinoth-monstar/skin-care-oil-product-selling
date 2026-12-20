import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight, Droplet, Menu, Pause, Play, X } from 'lucide-react'
import { ProductFaq } from '@/components/care-sections'
import { ClinicSection, SiteFooter } from '@/components/clinic-section'
import { HeritageStory } from '@/components/heritage-story'
import { OilStory } from '@/components/oil-story'
import { OrderDialog } from '@/components/order-dialog'
import { ProductSection } from '@/components/product-section'
import { FilmCollection, FilmPlayer } from '@/components/films'

export const Route = createFileRoute('/')({ component: Storefront })

const navigation = [
  { href: '#the-oil', label: 'The oil' },
  { href: '#our-story', label: 'Our story' },
  { href: '#the-ritual', label: 'Our films' },
  { href: '#the-clinic', label: 'The clinic' },
]

function Storefront() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [orderOpen, setOrderOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [film, setFilm] = useState<number | null>(null)
  const [paused, setPaused] = useState<boolean | null>(null)
  const [reduced, setReduced] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const still = paused ?? reduced
  const moving = !still && film === null && !orderOpen
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => { setReduced(preference.matches); setPaused(null) }
    const stage = document.querySelector('.oil-stage')
    const onScroll = () => setScrolled(!!stage && stage.getBoundingClientRect().top < -1)
    sync()
    onScroll()
    preference.addEventListener('change', sync)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      preference.removeEventListener('change', sync)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  const openOrder = () => {
    setMenuOpen(false)
    setOrderOpen(true)
  }

  return (
    <div id="top" className="storefront">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header" data-solid={scrolled || menuOpen}>
        <div className="site-header-inner">
          <a className="brand" href="#top" aria-label="Dr. Pradeepa’s home" onClick={() => setMenuOpen(false)}>
            <span className="brand-icon"><Droplet size={18} strokeWidth={1.35} aria-hidden="true" /></span>
            <span>Dr. Pradeepa’s</span>
          </a>
          <nav id="site-navigation" aria-label="Main navigation" className="site-nav" data-open={menuOpen}>
            {navigation.map(({ href, label }) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button type="button" className="motion-toggle" onClick={() => setPaused(!still)} aria-label={still ? 'Enable motion' : 'Pause motion'} title={still ? 'Enable motion' : 'Pause motion'}>
              {still ? <Play size={15} /> : <Pause size={15} />}
            </button>
            <button type="button" className="button-primary header-order" onClick={openOrder}>Enquire <ArrowUpRight size={15} aria-hidden="true" /></button>
            <button type="button" className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-controls="site-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
              {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        <OilStory moving={moving} reduced={reduced} onPlay={setFilm} />
        <HeritageStory moving={moving} onPlay={setFilm} />
        <FilmCollection moving={moving} onPlay={setFilm} />
        <ProductSection quantity={quantity} onQuantityChange={setQuantity} onOrder={openOrder} />
        <ProductFaq />
        <ClinicSection />
      </main>

      <SiteFooter />
      {film !== null && <FilmPlayer index={film} close={() => setFilm(null)} />}
      <OrderDialog open={orderOpen} onClose={() => setOrderOpen(false)} quantity={quantity} />
    </div>
  )
}
