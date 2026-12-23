import { useState } from 'react'
import { DemoTag, PageHero, Seo, TextLink } from '../components/ui.jsx'

const tabs = {
  Timetable: [['Monday, 4:30 pm', 'Physics: Laws of motion', 'Room 2'], ['Wednesday, 4:30 pm', 'Chemistry: Chemical bonding', 'Room 4'], ['Friday, 4:30 pm', 'Mathematics: Trigonometry', 'Room 1']],
  'Test scores': [['13 Dec 2026', 'Physics unit test', '42 / 50'], ['6 Dec 2026', 'Chemistry unit test', '38 / 50'], ['29 Nov 2026', 'Mathematics unit test', '45 / 50']],
  Assignments: [['Due 26 Dec', 'Friction: practice sheet 3', 'Pending'], ['Due 24 Dec', 'Periodic trends worksheet', 'Submitted'], ['Due 19 Dec', 'Identities: set B', 'Checked']],
}

export default function Portal() {
  const [tab, setTab] = useState('Timetable')
  return (
    <>
      <Seo title="Student Portal" description="A preview of the Meridian Academy student portal with sample timetable, scores and assignments." />
      <PageHero eyebrow="Student portal preview" title="One place for classes, scores and homework">A read-only preview with sample data. There is no sign-in and no real student account.</PageHero>
      <section className="wrap py-12">
        <DemoTag>Sample student · fictional data</DemoTag>
        <div className="card mt-5 overflow-hidden">
          <div className="bg-navy p-6 text-white">
            <p className="font-serif text-2xl">Good morning, Sample Student</p>
            <p className="mt-1 text-sm text-[#c9d2e3]">Class 11 · Evening batch · Attendance 92%</p>
          </div>
          <div className="flex flex-wrap gap-1 border-b border-line px-3" role="group" aria-label="Portal sections">
            {Object.keys(tabs).map((t) => (
              <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}
                className={`min-h-12 border-b-2 px-4 text-sm font-bold ${tab === t ? 'border-orange text-navy' : 'border-transparent'}`}>{t}</button>
            ))}
          </div>
          <ul className="divide-y divide-line px-6" aria-label={tab}>
            {tabs[tab].map(([when, what, info]) => (
              <li key={what} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr_auto]">
                <span className="text-sm">{when}</span><strong className="text-navy">{what}</strong><span className="text-sm font-bold text-rust">{info}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6"><TextLink to="/contact">Ask about portal access</TextLink></div>
      </section>
    </>
  )
}
