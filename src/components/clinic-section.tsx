import { ArrowUpRight, Droplet, MapPin } from 'lucide-react'
import { clinicAddress, directionsUrl } from '@/lib/product'

export function ClinicSection() {
  return (
    <section id="the-clinic" className="clinic-section" aria-labelledby="clinic-title">
      <div className="page-container clinic-layout">
        <div>
          <p className="eyebrow">The clinic</p>
          <h2 id="clinic-title">Visit us in<br /><em>Pattukkottai.</em></h2>
        </div>
        <div className="clinic-info">
          <MapPin size={22} strokeWidth={1.45} aria-hidden="true" />
          <h3>Dr. Pradeepa’s Skin, Hair &amp; Laser Clinic</h3>
          <p>Dr. Pradeepa Surendran</p>
          <address>{clinicAddress}</address>
          <a className="button-primary button-light" href={directionsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <a href="#top" className="brand" aria-label="Dr. Pradeepa’s, back to top">
          <span className="brand-icon"><Droplet size={17} strokeWidth={1.35} aria-hidden="true" /></span>
          <span>Dr. Pradeepa’s</span>
        </a>
        <nav aria-label="Footer navigation">
          <a href="#the-oil">The oil</a>
          <a href="#our-story">Our story</a>
          <a href="#faqs">FAQs</a>
          <a href="#the-clinic">The clinic</a>
        </nav>
        <details>
          <summary>Privacy and ordering <ArrowUpRight size={13} aria-hidden="true" /></summary>
          <p>The clinic stores your name, mobile number, town, quantity and optional note to respond to your enquiry. Keep medical records and sensitive health details out of the form. The clinic confirms the purchase and payment separately. For a correction or deletion, visit the clinic with your enquiry reference.</p>
        </details>
      </div>
    </footer>
  )
}
