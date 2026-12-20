import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowDown, ArrowRight, Check, Droplets, Leaf, Menu, ShieldCheck, ShoppingBag, Sparkles, Sprout, X } from 'lucide-react'
import { productPhotos } from '@/lib/product'
import { ProductSection } from '@/components/product-section'
import { OrderDialog } from '@/components/order-dialog'
import { CareSections } from '@/components/care-sections'
import { ClinicSection, SiteFooter } from '@/components/clinic-section'

export const Route = createFileRoute('/')({ component: Storefront })

const navItems = [{ label: 'The Oil', hash: 'the-oil' }, { label: 'Our Philosophy', hash: 'our-philosophy' }, { label: 'How to Use', hash: 'the-ritual' }, { label: 'FAQs', hash: 'faqs' }]

function Storefront() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [orderOpen, setOrderOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  return (
    <div className="min-h-screen bg-cream text-ink">
      <a href="#main-content" className="sr-only z-100 bg-white p-4 text-olive focus:not-sr-only focus:fixed focus:top-0">Skip to content</a>
      <div className="flex min-h-9 items-center justify-center gap-2 bg-olive px-4 py-2 text-center text-[10px] tracking-[0.06em] text-white sm:text-[11px]">
        <Leaf size={12} aria-hidden="true" /> A little care. A natural glow. <span className="mx-1 hidden opacity-40 sm:inline">|</span><span className="hidden sm:inline">From Dr. Pradeepa’s clinic to your daily ritual.</span>
      </div>
      <header className="sticky top-0 z-30 border-b border-olive/10 bg-cream/95 backdrop-blur-md">
        <div className="page-container flex h-[88px] items-center justify-between gap-5">
          <Link to="/" aria-label="Dr. Pradeepa’s home" className="flex min-w-0 items-center gap-2.5 text-olive">
            <Sprout className="size-8 shrink-0 stroke-[1.2] sm:size-10" aria-hidden="true" />
            <span><span className="block font-display text-[22px] leading-none tracking-tight sm:text-[27px]">Dr. Pradeepa’s</span><span className="mt-2 block text-[8px] tracking-[0.28em] sm:text-[9px]">NATURE. CARE. YOU.</span></span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 text-[12px] text-ink lg:flex xl:gap-9">
            {navItems.map(item => <Link key={item.hash} to="/" hash={item.hash} className="transition-colors hover:text-olive hover:underline hover:underline-offset-8">{item.label}</Link>)}
          </nav>
          <div className="flex shrink-0 items-center gap-3 sm:gap-6">
            <Link to="/" hash="the-oil" className="hidden items-center gap-3 text-xs font-medium sm:flex">Discover the oil <ArrowRight size={15} /></Link>
            <button className="relative rounded-full border border-olive/15 bg-transparent p-2.5 text-olive hover:bg-cream-deep" aria-label="Open order enquiry" onClick={() => setOrderOpen(true)}><ShoppingBag size={19} strokeWidth={1.5} /></button>
            <button className="rounded-full bg-transparent p-2 text-olive lg:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menuOpen && <nav id="mobile-nav" aria-label="Mobile navigation" className="grid gap-1 border-t border-line px-6 py-4 lg:hidden">{[...navItems, { label: 'Visit the clinic', hash: 'the-clinic' }].map(item => <Link key={item.hash} to="/" hash={item.hash} onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-3 text-sm hover:bg-cream-deep">{item.label}</Link>)}</nav>}
      </header>
      <main id="main-content">
        <section className="page-container relative grid items-center gap-10 pt-9 pb-13 sm:gap-12 sm:pt-12 lg:grid-cols-[1fr_1.02fr] lg:gap-14 lg:pt-10 lg:pb-12">
          <div className="hero-arrive min-w-0 py-2 lg:py-9">
            <div className="eyebrow mb-5 flex items-center gap-2.5 text-olive"><span className="h-px w-6 bg-olive/60" /> A little closer to nature</div>
            <h1 className="max-w-[600px] font-display text-[clamp(3.5rem,5.75vw,5.2rem)] leading-[1.07] tracking-[-0.035em]">Goodness of nature.<br /><em className="font-normal text-olive">A glow that’s</em><br /><em className="font-normal text-olive">truly you.</em></h1>
            <p className="mt-6 max-w-[370px] text-[14px] leading-[1.9] text-muted sm:text-[15px]">Meet your new daily ritual. Thoughtful skin care with Dr. Pradeepa’s Skin Care Oil — a little moment of nourishment, just for you.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
              <Link to="/" hash="the-oil" className="button-primary">Discover the oil <ArrowRight size={17} strokeWidth={1.5} /></Link>
              <Link to="/" hash="our-philosophy" className="flex items-center gap-2 border-b border-olive/40 py-1 text-[12px] font-medium text-olive">Our story <ArrowRight size={14} /></Link>
            </div>
            <div className="mt-10 flex max-w-[390px] flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 text-[10px] text-muted sm:gap-x-8 sm:text-[11px]">
              <span className="flex items-center gap-2"><Check size={13} className="text-olive" /> Sulfur free</span>
              <span className="flex items-center gap-2"><Check size={13} className="text-olive" /> Paraben free</span>
              <span className="flex items-center gap-2"><Leaf size={13} className="text-olive" /> Everyday care</span>
            </div>
          </div>
          <div className="hero-photo relative min-w-0 pb-5 pl-4 lg:pl-0">
            <div className="aspect-[.92] overflow-hidden rounded-t-[45%] rounded-b-2xl bg-cream-deep sm:aspect-[.94] lg:aspect-[.88]">
              <img src={productPhotos[0].src} alt={productPhotos[0].alt} fetchPriority="high" width="1600" height="1600" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -left-2 bottom-0 flex max-w-[250px] items-center gap-3.5 rounded-xl border border-white/70 bg-cream px-5 py-4 shadow-[0_8px_30px_#383e2310] sm:left-0 lg:-left-8">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e9eddf] text-olive"><Sprout size={22} strokeWidth={1.3} /></div>
              <p className="text-[11px] leading-relaxed text-muted"><span className="block font-medium text-ink">A little bottle. A lot of care.</span>From Dr. Pradeepa’s clinic.</p>
            </div>
            <div className="absolute top-7 -right-2 flex size-21 rotate-12 flex-col items-center justify-center rounded-full border border-olive/20 bg-cream text-center text-olive sm:size-24 lg:-right-6"><Leaf size={23} strokeWidth={1.2} /><span className="mt-1.5 text-[8px] font-medium tracking-[0.13em]">NATURE MEETS CARE</span></div>
          </div>
        </section>
        <div className="border-y border-line bg-[#f0f1e7]">
          <div className="page-container grid grid-cols-2 gap-x-4 gap-y-6 py-7 md:grid-cols-4">
            {[{ icon: Sprout, text: 'Thoughtfully made' }, { icon: Droplets, text: 'A simple daily ritual' }, { icon: ShieldCheck, text: 'Sulfur & paraben free' }, { icon: Sparkles, text: 'Care, from our clinic' }].map(({ icon: Icon, text }) => <div key={text} className="flex min-w-0 items-center justify-center gap-2.5 text-[10px] font-medium text-olive sm:text-xs"><Icon size={20} strokeWidth={1.3} className="shrink-0" />{text}</div>)}
          </div>
        </div>
        <ProductSection quantity={quantity} onQuantityChange={setQuantity} onOrder={() => setOrderOpen(true)} />
        <CareSections />
        <ClinicSection onOrder={() => setOrderOpen(true)} />
      </main>
      <SiteFooter />
      <OrderDialog open={orderOpen} onClose={() => setOrderOpen(false)} quantity={quantity} />
      <Link to="/" hash="the-oil" className="fixed right-4 bottom-5 z-20 flex items-center gap-2 rounded-full border border-line bg-cream px-4 py-3 text-[11px] font-medium text-olive shadow-md lg:hidden"><ShoppingBag size={14} /> Explore the oil <ArrowDown size={12} /></Link>
    </div>
  )
}
