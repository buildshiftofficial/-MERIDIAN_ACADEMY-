import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Mail, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { site, whatsappUrl } from '../data/site.js'
import { courses } from '../data/courses.js'
import { hasApi, post } from '../lib/api.js'

const nav = [['/', 'Home'], ['/about', 'About'], ['/courses', 'Courses'], ['/faculty', 'Faculty'], ['/results', 'Results'], ['/admissions', 'Admissions'], ['/contact', 'Contact']]

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    // Lazy pages may not be mounted yet, so retry briefly.
    let tries = 0
    const timer = setInterval(() => {
      const el = document.getElementById(hash.slice(1))
      if (el) el.scrollIntoView()
      if (el || ++tries > 20) clearInterval(timer)
    }, 50)
    return () => clearInterval(timer)
  }, [pathname, hash])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const linkClass = ({ isActive }) => `border-b-2 py-2 text-sm font-bold ${isActive ? 'border-orange text-navy' : 'border-transparent text-ink hover:text-cobalt'}`
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="Meridian Academy home" onClick={() => setOpen(false)}>
          <img src="/brand/logo-light.svg" alt="Meridian Academy" className="h-10 w-auto sm:h-11" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={linkClass}>{label}</NavLink>)}
        </nav>
        <Link to="/admissions?type=demo#enquiry" className="btn btn-primary hidden xl:inline-flex">Book a Free Demo</Link>
        <button type="button" className="grid size-12 place-items-center rounded-md border border-line bg-white text-navy lg:hidden"
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-white lg:hidden">
          <div className="wrap flex flex-col py-3">
            {[...nav, ['/student-portal', 'Student Portal']].map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
                className={({ isActive }) => `border-b border-line py-3.5 font-bold ${isActive ? 'text-cobalt' : 'text-navy'}`}>{label}</NavLink>
            ))}
            <Link to="/admissions?type=demo#enquiry" onClick={() => setOpen(false)} className="btn btn-primary my-4">Book a Free Demo</Link>
          </div>
        </nav>
      )}
    </header>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
    if (!ok) return setStatus({ ok, text: 'Enter a valid email address, such as name@example.com.' })
    setBusy(true)
    try {
      await post('/api/subscribe', { email: email.trim() })
      setStatus({ ok: true, text: hasApi ? 'Thank you. Your address is saved; this demo sends no email.' : 'Thank you. This is a demo, so no address was saved or emailed.' })
      setEmail('')
    } catch {
      setStatus({ ok: false, text: 'Could not subscribe just now. Please try again.' })
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="newsletter" className="font-serif text-xl text-white">Notices by email</label>
      <p className="mt-1 text-sm">Batch dates and test schedules, once a month.</p>
      <div className="mt-4 flex flex-col gap-2">
        <input id="newsletter" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => { setEmail(e.target.value); setStatus(null) }}
          aria-invalid={status?.ok === false} aria-describedby="newsletter-status" className="field mt-0 min-w-0" />
        <button type="submit" className="btn btn-accent" disabled={busy}>{busy ? 'Saving…' : 'Subscribe'}</button>
      </div>
      <p id="newsletter-status" role="status" className={`mt-2 min-h-5 text-sm ${status?.ok ? 'text-emerald-300' : 'text-orange-300'}`}>{status?.text}</p>
    </form>
  )
}

function Footer() {
  const link = 'inline-block py-1.5 hover:text-white hover:underline'
  return (
    <footer className="bg-navy text-[#c9d2e3]">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1fr_1.3fr]">
        <div>
          <img src="/brand/logo-dark.svg" alt="Meridian Academy" className="h-11 w-auto" loading="lazy" />
          <p className="mt-4 font-serif text-lg text-white italic">{site.tagline}</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-2.5"><MapPin size={18} className="shrink-0 text-orange" aria-hidden="true" /><span>{site.address.join(', ')}</span></li>
            <li><a className="flex gap-2.5 hover:text-white" href={`tel:${site.phone}`}><Phone size={18} className="shrink-0 text-orange" aria-hidden="true" />{site.phoneLabel}</a></li>
            <li><a className="flex gap-2.5 break-all hover:text-white" href={`mailto:${site.email}`}><Mail size={18} className="shrink-0 text-orange" aria-hidden="true" />{site.email}</a></li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-lg text-white">Institute</h2>
          <ul className="text-sm">
            {[...nav.slice(1), ['/student-portal', 'Student Portal']].map(([to, label]) => <li key={to}><Link className={link} to={to}>{label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Courses">
          <h2 className="mb-3 text-lg text-white">Courses</h2>
          <ul className="text-sm">
            {courses.map((c) => <li key={c.slug}><Link className={link} to={`/courses/${c.slug}`}>{c.title}</Link></li>)}
          </ul>
        </nav>
        <Newsletter />
      </div>
      <div className="border-t border-white/15">
        <p className="wrap py-6 pb-24 text-xs leading-relaxed lg:pb-6">
          © 2026 Meridian Academy. A fictional institute created as a BUILDSHIFT portfolio demonstration. All people, results, testimonials, figures, dates and contact details are invented; no real student selections are claimed.
        </p>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:p-3">Skip to content</a>
      <ScrollManager />
      <div className="bg-navy text-white">
        <p className="wrap py-2.5 text-center text-sm">
          <strong className="text-orange">Admissions open 2027–28.</strong> Batches begin April 2027.{' '}
          <Link to="/admissions#enquiry" className="font-bold underline underline-offset-4">Enquire now</Link>
          <span className="ml-2 hidden text-[#c9d2e3] md:inline">· Demo website, fictional institute</span>
        </p>
      </div>
      <Header />
      <main id="main" className="min-h-[60vh]">
        <Suspense key={pathname} fallback={<p className="wrap py-24" role="status">Loading…</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-line bg-white lg:hidden">
        <a href={`tel:${site.phone}`} className="flex min-h-14 items-center justify-center gap-2 font-bold text-navy"><Phone size={18} aria-hidden="true" /> Call</a>
        <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="flex min-h-14 items-center justify-center gap-2 bg-[#146c43] font-bold text-white"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>
      </div>
    </>
  )
}
