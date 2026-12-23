import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero, Seo } from '../components/ui.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { site, whatsappUrl } from '../data/site.js'

export default function Contact() {
  const rows = [
    [Phone, 'Phone', site.phoneLabel, `tel:${site.phone}`, 'Call now'],
    [MessageCircle, 'WhatsApp', 'Send a ready-written enquiry', whatsappUrl(), 'Open WhatsApp'],
    [Mail, 'Email', site.email, `mailto:${site.email}`, 'Write email'],
  ]
  return (
    <>
      <Seo title="Contact" description="Contact the Meridian Academy admissions office by phone, WhatsApp, email or enquiry form." />
      <PageHero eyebrow="Contact" title="Speak to the admissions office">These contact details are placeholders for a fictional institute.</PageHero>
      <div className="wrap grid gap-10 py-14 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {rows.map(([Icon, label, text, href, action]) => (
              <li key={label} className="flex gap-4 py-5">
                <Icon className="shrink-0 text-cobalt" aria-hidden="true" />
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold">{label}</h2>
                  <p className="text-sm break-words">{text}</p>
                  <a href={href} className="mt-1 inline-block py-2 font-bold text-cobalt underline" {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{action}</a>
                </div>
              </li>
            ))}
            <li className="flex gap-4 py-5"><MapPin className="shrink-0 text-cobalt" aria-hidden="true" /><address className="not-italic">{site.address.map((l) => <span key={l} className="block">{l}</span>)}</address></li>
            <li className="flex gap-4 py-5"><Clock className="shrink-0 text-cobalt" aria-hidden="true" /><p>{site.hours}</p></li>
          </ul>
          <p className="mt-5 text-sm">Current student? <Link to="/student-portal" className="font-bold text-cobalt underline">Preview the student portal</Link>.</p>
        </div>
        <div>
          <h2 className="h2 mb-5">Send an enquiry</h2>
          <EnquiryForm />
        </div>
      </div>
    </>
  )
}
