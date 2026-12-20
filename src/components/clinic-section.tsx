import { Link } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, MapPin, Sprout, Stethoscope } from 'lucide-react'
import { clinicAddress, directionsUrl } from '@/lib/product'

export function ClinicSection({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="the-clinic" className="bg-olive text-white">
      <div className="page-container grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="min-w-0">
          <p className="eyebrow text-[#dce2ce]">Personal care. A local connection.</p>
          <h2 className="mt-5 font-display text-[42px] leading-[1.15] tracking-tight sm:text-[52px]">A little guidance.<br /><em className="font-normal text-[#dde4cb]">A lot of care.</em></h2>
          <p className="mt-5 max-w-[390px] text-sm leading-7 text-[#e1e5d9]">Not sure where to begin? Speak with the clinic about the oil, your skin’s needs, or how to make it part of your routine.</p>
          <button type="button" onClick={onOrder} className="mt-7 inline-flex min-h-12 items-center justify-center gap-5 rounded-full bg-cream px-6 py-3 text-sm font-medium text-olive transition hover:bg-white hover:text-olive-dark">Enquire about the oil <ArrowRight size={16} /></button>
        </div>
        <div className="min-w-0 rounded-2xl border border-white/20 bg-white/5 p-6 sm:p-9">
          <div className="mb-5 flex size-11 items-center justify-center rounded-full border border-white/25 text-[#e0e6d4]"><Stethoscope size={22} strokeWidth={1.3} /></div>
          <p className="text-[10px] font-medium tracking-[.15em] text-[#dce2ce] uppercase">Care by</p>
          <h3 className="mt-2 font-display text-[27px] leading-tight sm:text-[30px]">Dr. Pradeepa Surendran</h3>
          <p className="mt-3 text-sm leading-6 text-[#e1e5d9]">Practising at Dr Pradeepa’s<br className="hidden sm:block" /> Skin, Hair &amp; Laser Clinic, Pattukkottai.</p>
          <div className="mt-6 flex items-start gap-3 border-t border-white/20 pt-6">
            <MapPin size={18} className="mt-1 shrink-0 text-[#dce2ce]" strokeWidth={1.5} />
            <div className="min-w-0"><address className="text-[13px] leading-6 text-[#e1e5d9] not-italic">{clinicAddress}</address><a href={directionsUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 border-b border-white/50 pb-1 text-xs font-medium text-white hover:border-white">Get directions <ArrowUpRight size={14} /><span className="sr-only"> (opens a new tab)</span></a></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-cream">
      <div className="page-container grid gap-8 py-12 sm:grid-cols-[1.2fr_1fr_1fr] sm:gap-12">
        <div className="min-w-0"><Link to="/" className="inline-flex items-center gap-2 text-olive"><Sprout size={29} strokeWidth={1.2} /><span className="font-display text-[25px]">Dr. Pradeepa’s</span></Link><p className="mt-4 max-w-[240px] text-xs leading-6 text-muted">One little bottle. A thoughtful ritual.<br />Skin care, with a personal touch.</p></div>
        <nav aria-label="Footer navigation" className="min-w-0"><h2 className="eyebrow mb-4 text-olive">Explore</h2><div className="grid justify-items-start gap-3 text-xs text-muted"><Link to="/" hash="the-oil" className="hover:text-olive hover:underline">Skin Care Oil</Link><Link to="/" hash="the-ritual" className="hover:text-olive hover:underline">Your care ritual</Link><Link to="/" hash="faqs" className="hover:text-olive hover:underline">Questions &amp; answers</Link></div></nav>
        <div className="min-w-0"><h2 className="eyebrow mb-4 text-olive">Rooted in Pattukkottai</h2><p className="max-w-[240px] text-xs leading-6 text-muted">Dr Pradeepa’s Skin, Hair &amp; Laser Clinic<br />Tamil Nadu, India</p><Link to="/" hash="the-clinic" className="mt-3 inline-flex items-center gap-2 text-xs text-olive hover:underline">Visit the clinic <ArrowUpRight size={13} /></Link></div>
      </div>
      <div className="page-container pb-6">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4 border-t border-line pt-5 text-[10px] leading-5 text-muted">
          <p>Dr. Pradeepa’s · Nature. Care. You.</p>
          <details className="w-full max-w-[460px] sm:w-auto"><summary className="cursor-pointer underline decoration-line underline-offset-4 hover:text-olive">Privacy &amp; ordering information</summary><p className="mt-3 max-w-[460px]">When you send an enquiry, your name, mobile number, town, quantity and optional note are saved so the clinic can respond. Please don’t include medical records or sensitive health details. Your contact details are not displayed publicly. No payment details are collected here. An enquiry is not a confirmed purchase: price, availability, delivery, payment and any applicable return terms must be agreed with the clinic before buying. For a correction or deletion request, visit the clinic and quote your enquiry reference.</p></details>
        </div>
      </div>
    </footer>
  )
}
