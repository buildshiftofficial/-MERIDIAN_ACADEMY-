import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, MessageCircle } from 'lucide-react'
import { DemoTag, PageHero, Seo } from '../components/ui.jsx'
import { courses, getCourse } from '../data/courses.js'
import { whatsappUrl } from '../data/site.js'
import NotFound from './NotFound.jsx'

export default function CourseDetails() {
  const course = getCourse(useParams().slug)
  if (!course) return <NotFound />
  return (
    <>
      <Seo title={course.title} description={course.summary} />
      <PageHero eyebrow={`${course.category} programme`} title={course.title}>{course.description}</PageHero>
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <Link to="/courses" className="inline-flex min-h-11 items-center gap-2 font-bold text-cobalt"><ArrowLeft size={16} aria-hidden="true" /> All courses</Link>
          <h2 className="h2 mt-6">Subjects</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {course.subjects.map((s) => <li key={s} className="card flex items-center gap-3 p-4 font-bold text-navy"><Check size={18} className="text-rust" aria-hidden="true" />{s}</li>)}
          </ul>
          <h2 className="h2 mt-12">Course structure</h2>
          <ol className="mt-6 border-l-2 border-orange pl-7">
            {course.structure.map(([k, v]) => <li key={k} className="pb-7 last:pb-0"><h3 className="text-xl font-semibold">{k}</h3><p className="mt-1">{v}</p></li>)}
          </ol>
          <h2 className="h2 mt-12">Batch details</h2>
          <DemoTag className="mt-4">Demonstration schedule</DemoTag>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {course.batches.map((b) => (
              <div key={b.name} className="card p-5">
                <h3 className="text-lg font-semibold">{b.name}</h3>
                <p className="mt-2 text-sm">{b.time}</p>
                <p className="text-sm">Up to {b.size} students</p>
                <p className="mt-2 text-sm font-bold text-navy">Starts {b.starts}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="card self-start p-6 lg:sticky lg:top-28">
          <dl className="divide-y divide-line">
            {[['Duration', course.duration], ['Target class', course.target], ['Subjects', course.subjects.join(', ')]].map(([k, v]) => (
              <div key={k} className="py-3"><dt className="text-xs font-bold tracking-wider text-rust uppercase">{k}</dt><dd className="mt-1 font-bold text-navy">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-5 grid gap-3">
            <Link to={`/admissions?course=${course.slug}#enquiry`} className="btn btn-primary">Enquire about this course</Link>
            <Link to={`/admissions?course=${course.slug}&type=demo#enquiry`} className="btn btn-accent">Book a free demo</Link>
            <a href={whatsappUrl(`Hello, I would like details of the ${course.title} course.`)} target="_blank" rel="noreferrer" className="btn btn-outline"><MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp</a>
          </div>
        </aside>
      </div>
      <nav aria-label="Other courses" className="wrap border-t border-line py-10">
        <h2 className="text-xl font-semibold">Other courses</h2>
        <ul className="mt-3 flex flex-wrap gap-3">
          {courses.filter((c) => c.slug !== course.slug).map((c) => <li key={c.slug}><Link to={`/courses/${c.slug}`} className="btn btn-outline">{c.title}</Link></li>)}
        </ul>
      </nav>
    </>
  )
}
