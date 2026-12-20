import { Plus } from 'lucide-react'

const questions = [
  {
    question: 'Is this oil suitable for my skin?',
    answer: 'The clinic can advise on suitability, especially for sensitive skin, allergies, existing skin conditions or if you use prescribed skin treatments.',
  },
  {
    question: 'Can I use it on a child?',
    answer: 'Please ask the clinic about age suitability and directions for your child before use.',
  },
  {
    question: 'How do I use it?',
    answer: 'Follow the directions on your pack or from your clinician, including how much to use and how often.',
  },
  {
    question: 'What happens after I send an enquiry?',
    answer: 'Keep the reference shown after you submit. The clinic will call you to confirm price, availability, delivery or collection and payment arrangements.',
  },
  {
    question: 'Where can I find the clinic?',
    answer: 'Dr. Pradeepa Surendran practises at Dr. Pradeepa’s Skin, Hair & Laser Clinic in Pattukkottai. See the address and directions below.',
  },
]

export function ProductFaq() {
  return (
    <section id="faqs" className="faq-section page-container" aria-labelledby="faq-title">
      <h2 id="faq-title">Questions<br /><em>&amp; answers</em></h2>
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question} <Plus size={17} className="faq-icon" aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
