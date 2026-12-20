import { useState } from 'react'
import { ArrowRight, Check, Leaf, Minus, Plus, ShieldCheck, ShoppingBag } from 'lucide-react'
import { productPhotos } from '@/lib/product'

type ProductSectionProps = { quantity: number; onQuantityChange: (quantity: number) => void; onOrder: (quantity: number) => void }

export function ProductSection({ quantity, onQuantityChange, onOrder }: ProductSectionProps) {
  const [activePhoto, setActivePhoto] = useState(0)
  const photo = productPhotos[activePhoto] ?? productPhotos[0]
  return (
    <section id="the-oil" className="scroll-mt-28 bg-white py-20 sm:py-28" aria-labelledby="product-title">
      <div className="page-container grid min-w-0 gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="min-w-0">
          <div className="relative aspect-square overflow-hidden rounded-[20px] bg-cream-deep">
            <img src={photo.src} alt={photo.alt} width={1600} height={1600} loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-cream px-3.5 py-2 text-[10px] font-semibold tracking-widest text-olive uppercase"><Leaf size={12} /> Our signature care</span>
          </div>
          <div className="mt-4 flex gap-3" aria-label="Product photographs">
            {productPhotos.map((item, index) => (
              <button key={item.src} type="button" onClick={() => setActivePhoto(index)} aria-label={`View ${item.label.toLowerCase()}`} aria-pressed={activePhoto === index} className={`h-20 w-20 overflow-hidden rounded-lg border-2 bg-cream text-ink transition sm:h-24 sm:w-24 ${activePhoto === index ? 'border-olive ring-2 ring-olive/10 ring-offset-2' : 'border-transparent hover:border-olive/40'}`}>
                <img src={item.src} alt={item.label} width={96} height={96} loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
            <p className="my-auto ml-2 max-w-24 text-[11px] leading-relaxed text-muted">A closer look at your everyday care.</p>
          </div>
        </div>
        <div className="min-w-0 self-center lg:py-3">
          <p className="eyebrow text-olive">One bottle. A little everyday care.</p>
          <h2 id="product-title" className="mt-4 font-display text-[48px] leading-[1.1] sm:text-[58px]">Skin Care Oil</h2>
          <p className="mt-3 text-sm text-muted">By Dr. Pradeepa’s</p>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-muted">Make a little space for yourself. Discover our signature skin care oil, with a simple approach to your daily care ritual.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {['Sulfur free', 'Paraben free'].map(label => <span key={label} className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3.5 py-2 text-xs text-olive"><Check size={13} />{label}</span>)}
          </div>
          <div className="mt-8 border-y border-line py-5">
            <p className="text-lg font-medium text-olive">A little care, made personal.</p>
            <p className="mt-1.5 text-xs leading-6 text-muted">Enquire for pricing, pack size and availability. The clinic will confirm the details before you purchase.</p>
          </div>
          <div className="mt-7 flex flex-wrap items-end gap-4">
            <div>
              <p id="quantity-label" className="mb-2 text-xs font-medium text-ink">Quantity</p>
              <div className="inline-flex h-13 items-center rounded-full border border-line" role="group" aria-labelledby="quantity-label">
                <button type="button" onClick={() => onQuantityChange(Math.max(1, quantity - 1))} disabled={quantity === 1} aria-label="Decrease quantity" className="flex h-12 w-12 items-center justify-center rounded-full bg-transparent text-olive hover:bg-cream disabled:text-muted/50"><Minus size={15} /></button>
                <output aria-live="polite" className="w-7 text-center text-sm tabular-nums">{quantity}</output>
                <button type="button" onClick={() => onQuantityChange(Math.min(10, quantity + 1))} disabled={quantity === 10} aria-label="Increase quantity" className="flex h-12 w-12 items-center justify-center rounded-full bg-transparent text-olive hover:bg-cream disabled:text-muted/50"><Plus size={15} /></button>
              </div>
            </div>
            <button type="button" onClick={() => onOrder(quantity)} className="button-primary min-w-0 flex-1"><ShoppingBag size={16} /> Enquire to order <ArrowRight size={17} className="ml-auto" /></button>
          </div>
          <p className="mt-3 text-center text-[11px] leading-5 text-muted">No payment now. Just a thoughtful first step.</p>
          <div className="mt-7 flex items-center justify-center gap-2 text-[11px] text-muted"><ShieldCheck size={15} className="shrink-0 text-olive" /> Your enquiry goes directly to the clinic’s order records.</div>
          <div className="mt-7 border-t border-line">
            <details className="group border-b border-line py-4">
              <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-medium">Product details <Plus size={16} className="shrink-0 transition group-open:rotate-45" /></summary>
              <p className="mt-3 text-xs leading-6 text-muted">Dr. Pradeepa’s Skin Care Oil. The supplied packaging states “Sulfur free” and “Paraben free”. Please confirm the full ingredient list, pack size and suitability with the clinic before purchasing.</p>
            </details>
            <details className="group border-b border-line py-4">
              <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-medium">Delivery & collection <Plus size={16} className="shrink-0 transition group-open:rotate-45" /></summary>
              <p className="mt-3 text-xs leading-6 text-muted">Tell us your town in the enquiry. The clinic will confirm whether delivery or collection is available, along with any charges and timing, before you decide to buy.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
