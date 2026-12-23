import { Link } from 'react-router-dom'
import { Faq, Heading, PageHero, Seo } from '../components/ui.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { faqs } from '../data/content.js'

const steps = [['Enquire', 'Send the form, call or message on WhatsApp.'], ['Visit or try a class', 'Meet a counsellor and sit in on a free demo.'], ['Placement test', 'A short paper to suggest the right batch.'], ['Enrol', 'Confirm the batch, submit documents and collect material.']]

export default function Admissions() {
  return (
    <>
      <Seo title="Admissions" description="Admission steps, enquiry form and free demo class requests for the 2027–28 session." />
      <PageHero eyebrow="Admissions 2027–28" title="Start with a conversation">
        Four steps from first question to first class. <a href="#enquiry" className="font-bold text-cobalt underline">Go to the enquiry form</a>.
      </PageHero>
      <ol className="wrap grid gap-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([t, d], i) => (
          <li key={t} className="border-t-2 border-navy pt-4">
            <span className="font-serif text-rust">Step {i + 1}</span>
            <h2 className="mt-1 text-xl font-semibold">{t}</h2>
            <p className="mt-2 text-sm leading-relaxed">{d}</p>
          </li>
        ))}
      </ol>
      <section id="enquiry" className="wrap grid scroll-mt-24 gap-10 pb-20 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <Heading eyebrow="Enquiry" title="Admission and demo class form">All fields except the message are required.</Heading>
          <h3 className="mt-8 text-xl font-semibold">Keep these ready for enrolment</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>Previous class marksheet</li><li>Two passport-size photographs</li><li>Proof of identity and address</li>
          </ul>
          <p className="mt-6">Want to see the batches first? <Link to="/courses" className="font-bold text-cobalt underline">Browse courses</Link>.</p>
        </div>
        <EnquiryForm />
      </section>
      <section className="wrap max-w-3xl pb-20">
        <h2 className="h2 mb-6">Admission questions</h2>
        <Faq items={faqs} />
      </section>
    </>
  )
}
