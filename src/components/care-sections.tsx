import { Link } from '@tanstack/react-router'
import { ArrowRight, Check, Droplets, Heart, Leaf, Plus, Sprout } from 'lucide-react'
import { productPhotos } from '@/lib/product'

const questions = [
  { question: 'What is Dr. Pradeepa’s Skin Care Oil?', answer: 'It is the single skin care oil featured in our store, available to enquire about through Dr. Pradeepa’s Skin, Hair & Laser Clinic in Pattukkottai. The bottle is labelled sulfur free and paraben free. Please ask the clinic for the full ingredient list, pack size and advice before ordering.' },
  { question: 'Is it suitable for my skin?', answer: 'Skin is personal. Please ask the clinic about suitability, especially if you have sensitive skin, an existing skin condition, allergies, or use prescribed skin treatments. Patch test as directed and stop use if irritation occurs. We do not promise a particular result or suitability for every skin type.' },
  { question: 'What are the ingredients?', answer: 'The supplied label states “Sulfur free | Paraben free”. A complete ingredient list has not been provided here. Please confirm the full list with the clinic before use, particularly if you have any allergies.' },
  { question: 'How much does it cost, and how do I order?', answer: 'Select your quantity and choose “Enquire to order”. Share your name, Indian mobile number and town. The clinic can then confirm the current price, pack size, availability and payment arrangements. Sending an enquiry does not confirm a purchase, and no payment is taken on this website.' },
  { question: 'Is delivery available?', answer: 'Include your town when you enquire. Delivery availability, charges and timing, or collection from the clinic, need to be confirmed by the clinic before you place a final order. No delivery promise is made by submitting an enquiry.' },
  { question: 'Where can I find the clinic?', answer: 'Dr. Pradeepa Surendran practices at Dr Pradeepa’s Skin, Hair & Laser Clinic, 18/B, Pillaiyar Koil St, Thangavel Nagar, Pattukkottai, Tamil Nadu 614601. You can find the full address and a directions link in the clinic section below.' },
]

export function CareSections() {
  return <>
    <section id="our-philosophy" className="bg-[#f0f1e8] py-16 sm:py-22 lg:py-25">
      <div className="page-container grid items-center gap-10 md:grid-cols-[1fr_1fr] lg:gap-24">
        <div className="relative min-w-0 pb-5 pr-5 sm:pr-8">
          <div className="aspect-[1.02] overflow-hidden rounded-tl-[110px] rounded-tr-2xl rounded-br-[110px] rounded-bl-2xl bg-[#e4e1d6] sm:aspect-square">
            <img src={productPhotos[1].src} alt={productPhotos[1].alt} loading="lazy" width="1600" height="1600" className="h-full w-full object-cover" />
          </div>
          <div className="absolute right-0 bottom-0 flex size-24 flex-col items-center justify-center rounded-full border-6 border-[#f0f1e8] bg-olive text-white sm:size-29"><Sprout size={30} strokeWidth={1.2} /><span className="mt-2 text-[8px] tracking-[.13em]">A LITTLE CARE</span></div>
        </div>
        <div className="min-w-0">
          <p className="eyebrow text-olive">Our philosophy</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.15] tracking-tight sm:text-5xl">Less complicated.<br /><em className="font-normal text-olive">More care.</em></h2>
          <p className="mt-6 max-w-lg text-sm leading-[1.95] text-muted">A good care routine doesn’t have to be a complicated one. Sometimes, it’s about slowing down and making space for a small, thoughtful ritual.</p>
          <p className="mt-4 max-w-lg text-sm leading-[1.95] text-muted">Meet Dr. Pradeepa’s Skin Care Oil — one simple addition to a routine chosen with your skin in mind. For personal guidance, start a conversation with the clinic.</p>
          <div className="mt-7 grid gap-4 text-[13px] text-ink">
            <p className="flex items-center gap-3"><Check size={16} className="text-olive" /> One product. A more considered routine.</p>
            <p className="flex items-center gap-3"><Check size={16} className="text-olive" /> Sulfur free & paraben free, as labelled.</p>
            <p className="flex items-center gap-3"><Check size={16} className="text-olive" /> A personal connection to our Pattukkottai clinic.</p>
          </div>
          <Link to="/" hash="the-clinic" className="mt-8 inline-flex items-center gap-3 border-b border-olive/40 pb-2 text-xs font-medium text-olive">Get to know our clinic <ArrowRight size={15} /></Link>
        </div>
      </div>
    </section>

    <section id="the-ritual" className="page-container py-17 sm:py-23">
      <div className="mx-auto max-w-xl text-center"><p className="eyebrow text-olive">Small moments. Thoughtful care.</p><h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">Your little ritual of <em className="font-normal text-olive">care.</em></h2><p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted">Keep it simple. Let your skin’s needs — and professional guidance — lead the way.</p></div>
      <div className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8 lg:mt-15 lg:gap-14">
        {[
          { icon: Leaf, number: '01', title: 'Get to know your skin', text: 'Check the complete ingredient list with the clinic. Patch test as directed before adding something new to your routine.' },
          { icon: Droplets, number: '02', title: 'Follow your guidance', text: 'Use the amount and frequency recommended on your pack or by your clinician. Keep away from eyes and use externally only.' },
          { icon: Heart, number: '03', title: 'Care, without the rush', text: 'Take a moment for yourself. If irritation occurs, stop use and seek advice. Your comfort always comes first.' },
        ].map(({ icon: Icon, number, title, text }) => <div key={number} className="relative min-w-0 text-center"><div className="relative mx-auto flex size-19 items-center justify-center rounded-full border border-olive/15 bg-[#f0f1e8] text-olive"><Icon size={27} strokeWidth={1.2} /><span className="absolute -top-1 -right-2 flex size-7 items-center justify-center rounded-full border-3 border-cream bg-olive text-[9px] text-white">{number}</span></div><h3 className="mt-6 font-display text-2xl">{title}</h3><p className="mx-auto mt-3 max-w-[290px] text-[13px] leading-[1.9] text-muted">{text}</p></div>)}
      </div>
      <p className="mx-auto mt-11 max-w-xl text-center text-[11px] leading-relaxed text-muted">General care guidance only, not a treatment plan. Follow the product label and your clinician’s advice.</p>
    </section>

    <section id="faqs" className="border-t border-line bg-[#f5f3ec] py-16 sm:py-21">
      <div className="page-container grid gap-9 md:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div className="min-w-0"><p className="eyebrow text-olive">A little clarity</p><h2 className="mt-4 font-display text-4xl leading-[1.15] tracking-tight sm:text-5xl">Good questions.<br /><em className="font-normal text-olive">Thoughtful answers.</em></h2><p className="mt-5 max-w-xs text-sm leading-[1.9] text-muted">Because feeling good about your care starts with knowing a little more.</p><Link to="/" hash="the-clinic" className="mt-7 inline-flex items-center gap-3 border-b border-olive/40 pb-2 text-xs font-medium text-olive">Still have a question? Visit us <ArrowRight size={15} /></Link></div>
        <div className="min-w-0 border-t border-line">{questions.map(item => <details key={item.question} className="group border-b border-line"><summary className="flex cursor-pointer items-center justify-between gap-5 py-5 text-[13px] leading-relaxed font-medium text-ink sm:text-sm">{item.question}<Plus size={17} strokeWidth={1.4} className="faq-icon shrink-0 text-olive" aria-hidden="true" /></summary><p className="pb-6 pr-5 text-[13px] leading-[1.95] text-muted">{item.answer}</p></details>)}</div>
      </div>
    </section>
  </>
}
