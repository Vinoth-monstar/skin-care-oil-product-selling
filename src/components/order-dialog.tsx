import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, CheckCircle2, LoaderCircle, LockKeyhole, RefreshCw, X } from 'lucide-react'
import { useAction } from '@/lib/actions'
import { enquiryInput } from '@/lib/enquiry-input'
import type { EnquiryInput, EnquiryReceipt } from '@/lib/enquiry-input'
import { validateInput } from '@/lib/monstarx/validation'
import { productPhotos } from '@/lib/product'
import { createEnquiry, checkEnquiry } from '@/server/enquiries'

const storageKey = 'dr-pradeepa-enquiry'
type Attempt = { id: string; attempted: boolean }

export function OrderDialog({ open, onClose, quantity }: { open: boolean; onClose: () => void; quantity: number }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const initialized = useRef(false)
  const attempt = useRef<Attempt>({ id: '', attempted: false })
  const [id, setId] = useState('')
  const [checked, setChecked] = useState(false)
  const [storageUnavailable, setStorageUnavailable] = useState(false)
  const [needsRecovery, setNeedsRecovery] = useState(false)
  const [receipt, setReceipt] = useState<EnquiryReceipt | null>(null)
  const [statusMessage, setStatusMessage] = useState('')
  const [values, setValues] = useState({ name: '', phone: '', town: '', note: '', consent: false })

  function remember(value: Attempt) {
    attempt.current = value
    try { localStorage.setItem(storageKey, JSON.stringify(value)) } catch { setStorageUnavailable(true) }
  }

  const recovery = useAction(checkEnquiry, {
    refresh: false,
    onSuccess: result => {
      if ('receipt' in result) {
        setChecked(true)
        if (result.receipt) {
          setReceipt(result.receipt)
          setStatusMessage('Your saved enquiry has been found.')
        } else if (attempt.current.attempted) {
          setNeedsRecovery(true)
          setStatusMessage('No saved enquiry has been found yet. Your earlier request may still be processing. Check again before sending another request, or visit the clinic for assistance.')
        }
      }
    },
  })

  const save = useAction(async ({ data }: { data: EnquiryInput }) => {
    remember({ id: data.id, attempted: true })
    try {
      const result = await createEnquiry({ data })
      if ('recoveryRequired' in result && result.recoveryRequired) setNeedsRecovery(true)
      else if ('error' in result && result.error) remember({ id: data.id, attempted: false })
      return result
    } catch (error) {
      setNeedsRecovery(true)
      throw error
    }
  }, {
    refresh: false,
    validate: ({ data }) => validateInput(enquiryInput, data),
    onSuccess: result => { if ('receipt' in result && result.receipt) setReceipt(result.receipt) },
  })

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true
    let previous: Attempt | null = null
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(storageKey) || 'null')
      if (raw && typeof raw === 'object' && 'id' in raw && typeof raw.id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(raw.id)) {
        previous = { id: raw.id, attempted: 'attempted' in raw && raw.attempted === true }
      }
    } catch { setStorageUnavailable(true) }
    const current = previous ?? { id: crypto.randomUUID(), attempted: false }
    remember(current)
    setId(current.id)
    if (current.attempted) { setNeedsRecovery(true); recovery.run({ data: { id: current.id } }) }
    else setChecked(true)
  }, [])

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) element.showModal()
    else if (!open && element.open) element.close()
  }, [open])

  const locked = !checked || needsRecovery || save.uncertain
  function fieldError(field: string) { return save.fieldErrors[field] ? <p id={`${field}-error`} className="field-error">{save.fieldErrors[field]}</p> : null }
  function update<K extends keyof typeof values>(field: K, value: (typeof values)[K]) { setValues(current => ({ ...current, [field]: value })); save.clearError() }

  function newEnquiry() {
    if (!receipt || save.uncertain) return
    const next = { id: crypto.randomUUID(), attempted: false }
    remember(next)
    setId(next.id)
    setReceipt(null)
    setNeedsRecovery(false)
    setStatusMessage('')
    save.clearError()
  }

  return (
    <dialog ref={dialog} aria-labelledby="order-heading" onCancel={event => { event.preventDefault(); if (!save.pending) onClose() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-line bg-cream p-0 text-ink shadow-2xl">
      <div className="relative p-6 sm:p-8">
        <button type="button" onClick={onClose} disabled={save.pending} aria-label="Close enquiry" className="absolute top-5 right-5 rounded-full bg-cream-deep p-2 text-olive hover:bg-line disabled:text-muted"><X size={18} /></button>
        <p className="eyebrow pr-10 text-olive">A little bottle. A lot of care.</p>
        <h2 id="order-heading" className="mt-2 pr-8 font-display text-3xl">{receipt ? 'Your enquiry is with us.' : 'Let’s start with a little care.'}</h2>
        {receipt ? (
          <div className="mt-7">
            <CheckCircle2 size={38} strokeWidth={1.3} className="text-olive" />
            <p className="mt-4 text-sm leading-relaxed text-muted">Your interest in Dr. Pradeepa’s Skin Care Oil has been saved. The clinic will use the mobile number you provided to follow up about availability, pricing and delivery.</p>
            <div className="mt-6 rounded-xl border border-line bg-white p-5">
              <p className="eyebrow text-muted">Your enquiry reference</p><p className="mt-2 text-xl font-semibold tracking-wider text-olive">{receipt.reference}</p>
              <p className="mt-3 text-sm text-muted">{receipt.quantity} {receipt.quantity === 1 ? 'bottle' : 'bottles'} requested · Awaiting clinic confirmation</p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">This is an enquiry, not a confirmed order. No payment has been taken. Keep your reference for any follow-up with the clinic.</p>
            {storageUnavailable && <p className="mt-3 text-xs text-amber-900">Please note your reference before closing. This browser cannot remember it for you.</p>}
            <div className="mt-7 flex flex-wrap gap-3"><button type="button" className="button-primary" onClick={onClose}>Continue exploring <Check size={16} /></button>{!save.uncertain && <button type="button" className="button-outline" onClick={newEnquiry}>New enquiry</button>}</div>
          </div>
        ) : (
          <>
            <p className="mt-3 text-sm leading-relaxed text-muted">Leave your details. We’ll confirm the price, availability and delivery options before you decide to buy.</p>
            <div className="my-6 flex items-center gap-4 rounded-xl border border-line bg-white p-3">
              <img src={productPhotos[2].src} alt="Dr. Pradeepa’s Skin Care Oil" className="aspect-square size-16 rounded-lg object-cover" width={80} height={80} />
              <div className="min-w-0"><p className="text-sm font-medium">Skin Care Oil</p><p className="mt-1 text-xs text-muted">{quantity} {quantity === 1 ? 'bottle' : 'bottles'} · Price confirmed by the clinic</p></div>
            </div>
            <form noValidate onSubmit={event => { event.preventDefault(); if (!locked) save.run({ data: { id, ...values, quantity } }) }}>
              <fieldset disabled={!save.ready || save.pending || locked} className="min-w-0 space-y-4">
                <div><label className="text-xs font-medium" htmlFor="enquiry-name">Your name <span className="text-muted">(required)</span></label><input id="enquiry-name" name="name" autoComplete="name" required minLength={2} maxLength={80} value={values.name} onChange={event => update('name', event.target.value)} aria-invalid={!!save.fieldErrors.name} aria-describedby={save.fieldErrors.name ? 'name-error' : undefined} className="field" placeholder="Full name" />{fieldError('name')}</div>
                <div><label className="text-xs font-medium" htmlFor="enquiry-phone">Indian mobile number <span className="text-muted">(required)</span></label><input id="enquiry-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} value={values.phone} onChange={event => update('phone', event.target.value)} aria-invalid={!!save.fieldErrors.phone} aria-describedby={save.fieldErrors.phone ? 'phone-hint phone-error' : 'phone-hint'} className="field" placeholder="e.g. +91 98765 43210" /><p id="phone-hint" className="mt-1.5 text-[11px] text-muted">10-digit mobile number, optionally with +91.</p>{fieldError('phone')}</div>
                <div><label className="text-xs font-medium" htmlFor="enquiry-town">Town or city <span className="text-muted">(required)</span></label><input id="enquiry-town" name="town" autoComplete="address-level2" required minLength={2} maxLength={100} value={values.town} onChange={event => update('town', event.target.value)} aria-invalid={!!save.fieldErrors.town} aria-describedby={save.fieldErrors.town ? 'town-error' : undefined} className="field" placeholder="Your town or city" />{fieldError('town')}</div>
                <div><label className="text-xs font-medium" htmlFor="enquiry-note">Anything you’d like to ask? <span className="text-muted">(optional)</span></label><textarea id="enquiry-note" name="note" maxLength={500} rows={3} value={values.note} onChange={event => update('note', event.target.value)} aria-invalid={!!save.fieldErrors.note} aria-describedby={save.fieldErrors.note ? 'note-error' : undefined} className="field resize-y" placeholder="Product questions or collection preferences…" />{fieldError('note')}</div>
                <div><label className="flex items-start gap-3 text-xs leading-relaxed text-muted"><input type="checkbox" required checked={values.consent} onChange={event => update('consent', event.target.checked)} aria-invalid={!!save.fieldErrors.consent} aria-describedby={save.fieldErrors.consent ? 'consent-error' : undefined} className="mt-0.5 size-4 shrink-0 accent-olive" /><span>I agree to be contacted by the clinic about this enquiry. My details will be stored and used for this enquiry and follow-up, not marketing.</span></label>{fieldError('consent')}</div>
                <button type="submit" className="button-primary w-full">{save.pending ? <><LoaderCircle size={17} className="animate-spin" /> Sending your enquiry…</> : <>Send order enquiry <ArrowRight size={17} /></>}</button>
              </fieldset>
              {save.error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-xs leading-relaxed text-red-800">{save.error}</p>}
              {fieldError('quantity')}{fieldError('id')}
            </form>
            {(locked || recovery.error) && <div className="mt-4 rounded-lg border border-line bg-white p-4">
              <p aria-live="polite" className="text-xs leading-relaxed text-muted">{recovery.pending ? 'Checking for your saved enquiry…' : statusMessage || 'Please check whether your enquiry was saved before submitting again. Your entered details have been kept.'}</p>
              <button type="button" disabled={!id || recovery.pending || save.pending} className="button-outline mt-3 w-full" onClick={() => recovery.run({ data: { id } })}>{recovery.pending ? <LoaderCircle size={14} className="animate-spin" /> : <RefreshCw size={14} />} Check saved enquiry</button>
              {recovery.error && <p role="alert" className="mt-3 text-xs leading-relaxed text-red-800">{recovery.error}</p>}
            </div>}
            {storageUnavailable && <p className="mt-3 text-xs text-amber-900">This browser cannot remember your enquiry. Keep this page open until you receive a reference.</p>}
            <p className="mt-4 flex items-start justify-center gap-2 text-center text-[10px] leading-relaxed text-muted"><LockKeyhole size={12} className="mt-0.5 shrink-0" /> No payment is taken. Your enquiry is not a confirmed order.</p>
          </>
        )}
      </div>
    </dialog>
  )
}
