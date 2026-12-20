import { useState } from 'react'
import { ArrowUpRight, Minus, Play, Plus } from 'lucide-react'
import { productPhotos, productVideo, productVideoPoster } from '@/lib/product'

type ProductSectionProps = {
  quantity: number
  onQuantityChange: (quantity: number) => void
  onOrder: () => void
}

export function ProductSection({ quantity, onQuantityChange, onOrder }: ProductSectionProps) {
  const [activeMedia, setActiveMedia] = useState<number | 'video'>(1)
  const photo = activeMedia === 'video' ? null : productPhotos[activeMedia]

  return (
    <section id="the-oil" className="product-section" aria-labelledby="product-title">
      <div className="page-container product-layout">
        <div className="product-gallery">
          <div id="product-gallery-main" className="gallery-main">
            {photo ? (
              <img src={photo.src} alt={photo.alt} width={1200} height={1200} loading="lazy" />
            ) : (
              <video src={productVideo} poster={productVideoPoster} controls muted playsInline preload="none" aria-label="360 degree view of the Skin Care Oil bottle" />
            )}
          </div>
          <div className="gallery-options" aria-label="Choose a product view">
            {productPhotos.map((item, index) => (
              <button type="button" key={item.src} onClick={() => setActiveMedia(index)} aria-label={item.label} aria-pressed={activeMedia === index} aria-controls="product-gallery-main">
                <img src={item.src} alt="" width={72} height={72} loading="lazy" />
              </button>
            ))}
            <button type="button" className="gallery-video-button" onClick={() => setActiveMedia('video')} aria-label="View 360 degree video" aria-pressed={activeMedia === 'video'} aria-controls="product-gallery-main">
              <Play size={15} aria-hidden="true" /> 360°
            </button>
          </div>
        </div>

        <div className="product-copy">
          <p className="eyebrow">Dr. Pradeepa’s</p>
          <h2 id="product-title">Skin Care <em>Oil</em></h2>
          <p className="product-intro">Available through Dr. Pradeepa’s Skin, Hair &amp; Laser Clinic in Pattukkottai.</p>

          <div className="product-order">
            <div className="quantity-field">
              <p id="quantity-label">Quantity</p>
              <div className="quantity-control" role="group" aria-labelledby="quantity-label">
                <button type="button" onClick={() => onQuantityChange(quantity - 1)} disabled={quantity <= 1} aria-label="Decrease quantity"><Minus size={16} aria-hidden="true" /></button>
                <output aria-live="polite">{quantity}</output>
                <button type="button" onClick={() => onQuantityChange(quantity + 1)} disabled={quantity >= 10} aria-label="Increase quantity"><Plus size={16} aria-hidden="true" /></button>
              </div>
            </div>
            <button type="button" className="button-primary product-order-button" onClick={onOrder}>Enquire to order <ArrowUpRight size={17} aria-hidden="true" /></button>
          </div>
          <p className="product-followup">The clinic will confirm the price, pack size, availability and delivery options before you purchase.</p>

          <div className="product-details">
            <details>
              <summary>Product details <Plus className="faq-icon" size={17} aria-hidden="true" /></summary>
              <p>The bottle is labelled sulfur free and paraben free. Ask the clinic for the complete ingredient list and guidance for your skin.</p>
            </details>
            <details>
              <summary>Delivery and collection <Plus className="faq-icon" size={17} aria-hidden="true" /></summary>
              <p>Include your town in the enquiry. The clinic will confirm whether delivery or collection is available and share the charges and timing.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
