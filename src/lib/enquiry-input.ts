import { z } from 'zod'

export const enquiryInput = z.object({
  id: z.string().uuid('Please reopen the enquiry form to prepare your request.'),
  name: z.string().trim().min(2, 'Enter your name, at least 2 characters.').max(80, 'Keep your name to 80 characters or fewer.'),
  phone: z.string().trim().transform(value => value.replace(/[\s()-]/g, '')).refine(value => /^(?:\+91|91)?[6-9]\d{9}$/.test(value), 'Enter a valid 10-digit Indian mobile number, optionally with +91.'),
  town: z.string().trim().min(2, 'Enter your town or city, at least 2 characters.').max(100, 'Keep your town or city to 100 characters or fewer.'),
  quantity: z.number().int('Choose a whole number of bottles.').min(1, 'Choose at least 1 bottle.').max(10, 'For more than 10 bottles, please contact the clinic.'),
  note: z.string().trim().max(500, 'Keep your note to 500 characters or fewer.'),
  consent: z.boolean().refine(value => value, 'Please agree to be contacted about this enquiry.'),
})

export type EnquiryInput = z.input<typeof enquiryInput>
export type EnquiryReceipt = { reference: string; quantity: number; createdAt: string }
