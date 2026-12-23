import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Info, Minus, Plus } from 'lucide-react'

const setMeta = (selector, attr, value) => document.head.querySelector(selector)?.setAttribute(attr, value)

export function Seo({ title, description }) {
  const { pathname } = useLocation()
  useEffect(() => {
    const full = title ? `${title} | Meridian Academy` : 'Meridian Academy — Learn With Purpose. Achieve With Confidence.'
    document.title = full
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', full)
    setMeta('meta[property="og:description"]', 'content', description)
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = Object.assign(document.createElement('link'), { rel: 'canonical' })
      document.head.appendChild(link)
    }
    link.href = window.location.origin + pathname
  }, [title, description, pathname])
  return null
}

export function DemoTag({ children = 'Fictional demonstration data', className = '' }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-full border border-orange/50 bg-[#fbf0e4] px-3 py-1.5 text-xs font-bold text-[#74400f] ${className}`}>
      <Info size={14} aria-hidden="true" className="shrink-0" /> {children}
    </p>
  )
}

export function Heading({ eyebrow, title, children, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h2">{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed">{children}</p>}
    </div>
  )
}

export function PageHero({ eyebrow, title, children }) {
  return (
    <section className="border-b border-line bg-white">
      <div className="wrap py-14 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl leading-[1.1] font-semibold sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">{children}</p>
      </div>
    </section>
  )
}

export function TextLink({ to, children }) {
  return (
    <Link to={to} className="inline-flex min-h-11 items-center gap-2 font-bold text-cobalt underline-offset-4 hover:underline">
      {children} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  )
}

export function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map(([q, a], i) => (
        <div key={q}>
          <h3>
            <button type="button" id={`faq-q${i}`} aria-expanded={open === i} aria-controls={`faq-a${i}`} onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-semibold">
              {q}
              {open === i ? <Minus size={20} className="shrink-0 text-rust" aria-hidden="true" /> : <Plus size={20} className="shrink-0 text-rust" aria-hidden="true" />}
            </button>
          </h3>
          <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} hidden={open !== i} className="max-w-2xl pb-6 leading-relaxed">{a}</div>
        </div>
      ))}
    </div>
  )
}

export function CtaBand() {
  return (
    <section className="wrap py-16 sm:py-20">
      <div className="grid gap-8 rounded-2xl bg-orange p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <h2 className="h2">Admissions for 2027–28 are open</h2>
          <p className="mt-3 text-lg text-navy">Tell us the class and the goal. We will suggest a programme and a batch.</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link to="/admissions#enquiry" className="btn btn-primary">Send an enquiry</Link>
          <Link to="/contact" className="btn border border-navy text-navy hover:bg-white/40">Talk to us</Link>
        </div>
      </div>
    </section>
  )
}
