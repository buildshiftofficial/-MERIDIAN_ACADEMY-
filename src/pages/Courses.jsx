import { Link, useSearchParams } from 'react-router-dom'
import { Calendar, Clock, Search, Users } from 'lucide-react'
import { CtaBand, PageHero, Seo } from '../components/ui.jsx'
import { categories, classes, courses } from '../data/courses.js'

export default function Courses() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const category = params.get('category') || 'All'
  const level = params.get('class') || 'All classes'

  const update = (key, value, fallback) => {
    const next = new URLSearchParams(params)
    if (value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const shown = courses.filter((c) => {
    const text = [c.title, c.summary, c.target, c.category, ...c.subjects].join(' ').toLowerCase()
    return (category === 'All' || c.category === category)
      && (level === 'All classes' || c.classes.includes(level))
      && terms.every((t) => text.includes(t))
  })

  return (
    <>
      <Seo title="Courses" description="JEE, NEET, Class 9–12 foundation and test series programmes. Search and filter by class and goal." />
      <PageHero eyebrow="Courses" title="Find the programme that matches the goal">Filter by stream or class, or search for a subject. Dates and batch sizes are demonstration data.</PageHero>
      <section className="wrap py-12">
        <div className="card grid gap-5 p-5 sm:grid-cols-[1fr_14rem]">
          <div>
            <label htmlFor="search" className="label">Search courses</label>
            <div className="relative">
              <Search size={18} className="pointer-events-none absolute top-1/2 left-3.5 mt-[3px] -translate-y-1/2" aria-hidden="true" />
              <input id="search" type="search" className="field !pl-11" placeholder="Try “biology” or “JEE”" value={q} onChange={(e) => update('q', e.target.value, '')} />
            </div>
          </div>
          <div>
            <label htmlFor="level" className="label">Class</label>
            <select id="level" className="field" value={level} onChange={(e) => update('class', e.target.value, 'All classes')}>
              {classes.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex flex-wrap gap-2 sm:col-span-2" role="group" aria-label="Filter by stream">
            {categories.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => update('category', c, 'All')}
                className={`min-h-11 rounded-full border px-4 text-sm font-bold ${category === c ? 'border-navy bg-navy text-white' : 'border-line bg-cream text-navy hover:border-navy'}`}>{c}</button>
            ))}
          </div>
        </div>
        <p className="mt-6 text-sm font-bold" role="status">{shown.length} {shown.length === 1 ? 'course' : 'courses'} found</p>

        {shown.length === 0 ? (
          <div className="card mt-4 p-10 text-center">
            <h2 className="text-2xl font-semibold">No course matches these filters</h2>
            <button type="button" className="btn btn-primary mt-5" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>Clear filters</button>
          </div>
        ) : (
          <ul className="mt-4 space-y-6">
            {shown.map((c) => (
              <li key={c.slug} className="card grid overflow-hidden lg:grid-cols-[1fr_20rem]">
                <div className="p-6 sm:p-8">
                  <p className="eyebrow">{c.category}</p>
                  <h2 className="text-2xl font-semibold sm:text-3xl">{c.title}</h2>
                  <p className="mt-3 max-w-xl leading-relaxed">{c.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Subjects">
                    {c.subjects.map((s) => <li key={s} className="rounded-md bg-cream px-3 py-1 text-sm font-semibold text-navy">{s}</li>)}
                  </ul>
                  <details className="mt-5">
                    <summary className="py-2 font-bold text-cobalt">Course structure and batches</summary>
                    <ol className="mt-2 space-y-2 text-sm">
                      {c.structure.map(([k, v]) => <li key={k}><strong className="text-navy">{k}:</strong> {v}</li>)}
                    </ol>
                    <ul className="mt-4 space-y-1 text-sm">
                      {c.batches.map((b) => <li key={b.name}><strong className="text-navy">{b.name} batch:</strong> {b.time}; up to {b.size} students; starts {b.starts}</li>)}
                    </ul>
                  </details>
                </div>
                <div className="flex flex-col justify-between gap-6 border-t border-line bg-[#fbfaf6] p-6 lg:border-t-0 lg:border-l">
                  <dl className="space-y-4 text-sm">
                    {[[Clock, 'Duration', c.duration], [Users, 'Target class', c.target], [Calendar, 'Next batch', c.batches[0].starts]].map(([Icon, k, v]) => (
                      <div key={k} className="flex gap-3"><Icon size={18} className="mt-0.5 shrink-0 text-rust" aria-hidden="true" /><div><dt className="font-bold text-navy">{k}</dt><dd>{v}</dd></div></div>
                    ))}
                  </dl>
                  <div className="grid gap-2">
                    <Link to={`/admissions?course=${c.slug}#enquiry`} className="btn btn-primary">Enquire<span className="sr-only"> about {c.title}</span></Link>
                    <Link to={`/courses/${c.slug}`} className="btn btn-outline">View details<span className="sr-only"> of {c.title}</span></Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <CtaBand />
    </>
  )
}
