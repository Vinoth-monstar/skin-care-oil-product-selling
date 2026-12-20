import { createServerFn } from '@tanstack/react-start'
import { and, eq, gte, sql } from 'drizzle-orm'
import { productEnquiries } from '@/db/schema'
import { getDb } from '@/lib/db'
import { enquiryInput } from '@/lib/enquiry-input'
import { validateInput, invalidInput } from '@/lib/monstarx/validation'

export const createEnquiry = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => input)
  .handler(async ({ data }) => {
    const checked = validateInput(enquiryInput, data)
    if (!checked.ok) return { error: checked.error }
    const input = checked.data
    try {
      const db = await getDb()
      const existing = await db.select({ reference: productEnquiries.reference, quantity: productEnquiries.quantity, createdAt: productEnquiries.createdAt }).from(productEnquiries).where(eq(productEnquiries.id, input.id)).get()
      if (existing) return { receipt: existing }
      const normalizedPhone = input.phone.slice(-10)
      const since = new Date(Date.now() - 86_400_000).toISOString()
      const recent = await db.select({ total: sql<number>`count(*)` }).from(productEnquiries).where(and(eq(productEnquiries.phone, normalizedPhone), gte(productEnquiries.createdAt, since))).get()
      if (Number(recent?.total ?? 0) >= 5) return { error: invalidInput('You have already sent several enquiries today. Please visit the clinic for help, or try another day.', { phone: 'A maximum of 5 enquiries per mobile number is allowed each day.' }).error }
      await db.insert(productEnquiries).values({ ...input, phone: normalizedPhone, reference: `DP-${crypto.randomUUID().slice(0, 8).toUpperCase()}`, createdAt: new Date().toISOString(), status: 'new' }).onConflictDoNothing({ target: productEnquiries.id })
      const saved = await db.select({ reference: productEnquiries.reference, quantity: productEnquiries.quantity, createdAt: productEnquiries.createdAt }).from(productEnquiries).where(eq(productEnquiries.id, input.id)).get()
      if (!saved) return { error: 'We could not confirm your enquiry. Please check its saved status before trying again.', recoveryRequired: true }
      return { receipt: saved }
    } catch (error) {
      console.error('Product enquiry could not be confirmed', error)
      return { error: 'We could not confirm your enquiry. Please check its saved status below before trying again.', recoveryRequired: true }
    }
  })

export const checkEnquiry = createServerFn({ method: 'GET' })
  .inputValidator((input: { id: string }) => input)
  .handler(async ({ data }) => {
    if (typeof data.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.id)) return { error: 'This enquiry could not be identified. Please visit the clinic for assistance.' }
    try {
      const db = await getDb()
      // The unguessable per-browser request ID is a capability. No contact details are returned.
      const receipt = await db.select({ reference: productEnquiries.reference, quantity: productEnquiries.quantity, createdAt: productEnquiries.createdAt }).from(productEnquiries).where(eq(productEnquiries.id, data.id)).get()
      return { receipt: receipt ?? null }
    } catch (error) {
      console.error('Product enquiry status unavailable', error)
      return { error: 'We could not check your enquiry yet. Please keep this page open and check again when your connection is back.' }
    }
  })
