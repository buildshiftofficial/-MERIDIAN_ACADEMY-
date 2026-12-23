import { useState } from 'react'
import { CtaBand, DemoTag, PageHero, Seo } from '../components/ui.jsx'
import { Portrait } from '../components/Art.jsx'
import { results } from '../data/people.js'

export default function Results() {
  const [exam, setExam] = useState('All')
  const [year, setYear] = useState('All')
  const exams = ['All', ...new Set(results.map((r) => r.exam))]
  const years = ['All', ...new Set(results.map((r) => String(r.year)))]
  const shown = results.filter((r) => (exam === 'All' || r.exam === exam) && (year === 'All' || String(r.year) === year))
  const select = (id, label, value, set, options) => (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <select id={id} className="field" value={value} onChange={(e) => set(e.target.value)}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
  return (
    <>
      <Seo title="Results" description="Sample student achievement profiles by examination and year. All data is fictional." />
      <PageHero eyebrow="Results" title="Student achievements">A template for publishing verified results, shown here with invented sample entries.</PageHero>
      <section className="wrap py-12">
        <div role="note" className="rounded-xl border-2 border-orange bg-[#fbf0e4] p-5 text-navy">
          <strong>Fictional demonstration data.</strong> These students, ranks and scores do not exist, and no real selections are claimed.
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:max-w-xl">
          {select('exam', 'Examination category', exam, setExam, exams)}
          {select('year', 'Year', year, setYear, years)}
        </div>
        <p className="mt-5 text-sm font-bold" role="status">Showing {shown.length} of {results.length} sample profiles</p>
        {shown.length === 0 ? (
          <div className="card mt-4 p-10 text-center">
            <h2 className="text-2xl font-semibold">No sample entry for this combination</h2>
            <button type="button" className="btn btn-primary mt-5" onClick={() => { setExam('All'); setYear('All') }}>Clear filters</button>
          </div>
        ) : (
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((r) => (
              <li key={r.id} className="card p-6">
                <div className="flex items-center gap-4">
                  <Portrait person={r} className="size-16 shrink-0 rounded-full" />
                  <div><h2 className="text-xl font-semibold">{r.name}</h2><p className="text-sm">{r.exam} · {r.year}</p></div>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4">
                  <div><dt className="text-xs font-bold tracking-wider text-rust uppercase">Rank</dt><dd className="font-serif text-lg font-semibold text-navy">{r.rank}</dd></div>
                  <div><dt className="text-xs font-bold tracking-wider text-rust uppercase">Score</dt><dd className="font-serif text-lg font-semibold text-navy">{r.score}</dd></div>
                </dl>
                <p className="mt-3 text-xs">Sample profile</p>
              </li>
            ))}
          </ul>
        )}
      </section>
      <CtaBand />
    </>
  )
}
