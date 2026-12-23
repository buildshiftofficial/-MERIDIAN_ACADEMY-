import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CtaBand, DemoTag, PageHero, Seo } from '../components/ui.jsx'
import { Portrait } from '../components/Art.jsx'
import { faculty } from '../data/people.js'

export default function Faculty() {
  const { hash } = useLocation()
  const [subject, setSubject] = useState('All')
  const subjects = ['All', ...new Set(faculty.map((f) => f.subject))]
  const shown = faculty.filter((f) => subject === 'All' || f.subject === subject)
  return (
    <>
      <Seo title="Faculty" description="Meet the fictional teaching faculty of Meridian Academy by subject." />
      <PageHero eyebrow="Faculty" title="The people at the front of the room">Each mentor teaches, holds doubt hours and follows up with a small group of students.</PageHero>
      <section className="wrap py-12">
        <DemoTag>Fictional faculty profiles · illustrated portraits · qualifications are placeholders</DemoTag>
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter faculty by subject">
          {subjects.map((s) => (
            <button key={s} type="button" aria-pressed={subject === s} onClick={() => setSubject(s)}
              className={`min-h-11 rounded-full border px-4 text-sm font-bold ${subject === s ? 'border-navy bg-navy text-white' : 'border-line bg-white text-navy hover:border-navy'}`}>{s}</button>
          ))}
        </div>
        <ul className="mt-8 grid gap-6 lg:grid-cols-2">
          {shown.map((f) => (
            <li key={f.id} id={f.id} className={`card grid scroll-mt-28 overflow-hidden sm:grid-cols-[12rem_1fr] ${hash === `#${f.id}` ? 'ring-2 ring-cobalt' : ''}`}>
              <Portrait person={f} className="h-64 w-full sm:h-full" />
              <div className="p-6">
                <p className="eyebrow">{f.subject}</p>
                <h2 className="text-2xl font-semibold">{f.name}</h2>
                <p className="text-sm font-bold text-navy">{f.role}</p>
                <p className="mt-3 leading-relaxed">{f.bio}</p>
                <dl className="mt-4 border-t border-line pt-3 text-sm">
                  <dt className="font-bold text-navy">Qualifications</dt><dd>{f.qualifications}</dd>
                  <dt className="mt-2 font-bold text-navy">Experience</dt><dd>{f.experience}</dd>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  )
}
