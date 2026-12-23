import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { CtaBand, DemoTag, Faq, Heading, Seo, TextLink } from '../components/ui.jsx'
import { ClassroomScene, Portrait, StudyScene } from '../components/Art.jsx'
import { courses } from '../data/courses.js'
import { faculty, results, testimonials } from '../data/people.js'
import { faqs, method, notices } from '../data/content.js'

const highlights = [['25–40', 'students in a classroom batch'], ['5', 'programmes, Class 9 to repeaters'], ['Weekly', 'tests with written error review'], ['Monthly', 'progress report for parents']]

export default function Home() {
  const [t, setT] = useState(0)
  const quote = testimonials[t]
  const step = (d) => setT((t + d + testimonials.length) % testimonials.length)
  return (
    <>
      <Seo description="Meridian Academy: JEE, NEET and school foundation coaching in small batches. A fictional BUILDSHIFT demonstration site." />

      <section className="wrap grid items-center gap-12 py-12 lg:grid-cols-[1.1fr_.9fr] lg:py-20">
        <div>
          <p className="eyebrow">Classes 9–12 · JEE · NEET</p>
          <h1 className="text-4xl leading-[1.08] font-semibold sm:text-6xl">A Stronger Foundation. <em className="font-medium text-cobalt">A Brighter Future.</em></h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">Meridian Academy teaches in small batches, tests often and tells students plainly what to work on next. Learn with purpose, and walk into the exam hall with confidence.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/courses" className="btn btn-primary">Explore Courses</Link>
            <Link to="/admissions?type=demo#enquiry" className="btn btn-outline">Book a Free Demo</Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <StudyScene className="aspect-[13/15] w-full rounded-t-full rounded-b-2xl" />
          <Link to="/admissions#enquiry" className="card absolute -bottom-5 left-3 flex items-center gap-4 p-4 shadow-lg shadow-navy/10 sm:-left-8">
            <span className="font-serif text-3xl font-semibold text-rust">April</span>
            <span className="text-sm leading-snug"><strong className="block text-navy">New batches 2027</strong>Reserve a seat <ArrowUpRight size={14} className="inline" aria-hidden="true" /></span>
          </Link>
        </div>
      </section>

      <section aria-label="Academic highlights" className="border-y border-line bg-white">
        <div className="wrap py-8">
          <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {highlights.map(([v, l]) => (
              <div key={l} className="border-l-2 border-orange pl-4">
                <dt className="font-serif text-3xl font-semibold text-navy">{v}</dt>
                <dd className="text-sm">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs">Figures are illustrative demonstration data.</p>
        </div>
      </section>

      <section className="wrap grid items-center gap-12 py-20 lg:grid-cols-2">
        <ClassroomScene className="aspect-[10/7] w-full rounded-2xl" />
        <div>
          <Heading eyebrow="The institute" title="Coaching that still feels like a classroom">
            We are built around a simple idea: a student learns faster when a teacher knows exactly where they are stuck.
          </Heading>
          <blockquote className="my-6 border-l-4 border-cobalt pl-5 font-serif text-xl text-navy italic">No question is too basic to ask twice.</blockquote>
          <TextLink to="/about">About Meridian</TextLink>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[.8fr_1.6fr]">
          <div>
            <Heading eyebrow="Programmes" title="Featured courses">Choose by the goal, then pick the batch that fits the school day.</Heading>
            <div className="mt-6"><TextLink to="/courses">Compare all courses</TextLink></div>
          </div>
          <ul className="border-t border-navy">
            {courses.map((c, i) => (
              <li key={c.slug} className="border-b border-line">
                <Link to={`/courses/${c.slug}`} className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-3 py-6">
                  <span className="font-serif text-rust">0{i + 1}</span>
                  <span>
                    <span className="block font-serif text-xl font-semibold text-navy group-hover:text-cobalt sm:text-2xl">{c.title}</span>
                    <span className="mt-1 block text-sm">{c.summary}</span>
                    <span className="mt-2 block text-xs font-bold text-cobalt">{c.target} · {c.duration}</span>
                  </span>
                  <ArrowUpRight className="text-navy transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading eyebrow="Faculty" title="Teachers who explain, then listen" />
          <TextLink to="/faculty">Meet all faculty</TextLink>
        </div>
        <DemoTag className="mt-4">Fictional faculty · illustrated portraits</DemoTag>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {faculty.slice(0, 4).map((f, i) => (
            <li key={f.id} className={i % 2 ? 'lg:mt-10' : ''}>
              <Link to={`/faculty#${f.id}`} className="group block">
                <Portrait person={f} className="aspect-[5/6] w-full rounded-xl" />
                <h3 className="mt-3 text-xl font-semibold group-hover:text-cobalt">{f.name}</h3>
                <p className="text-sm">{f.role}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-navy py-20 text-[#c9d2e3]">
        <div className="wrap">
          <p className="eyebrow !text-orange">Learning methodology</p>
          <h2 className="h2 !text-white">Five steps, repeated all year</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-5 md:gap-5">
            {method.map(([name, text], i) => (
              <li key={name} className="border-t border-white/25 pt-5 md:[&:nth-child(2)]:mt-[-0.75rem] md:[&:nth-child(3)]:mt-[-1.5rem] md:[&:nth-child(4)]:mt-[-2.25rem] md:[&:nth-child(5)]:mt-[-3rem]">
                <span className="font-serif text-3xl text-orange">{i + 1}</span>
                <h3 className="mt-2 text-xl !text-white">{name}</h3>
                <p className="mt-2 text-sm leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-12 py-20 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Heading eyebrow="Results and achievements" title="Progress worth recording" />
          <DemoTag className="mt-4">Sample results · not real students or selections</DemoTag>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {results.slice(0, 4).map((r) => (
              <li key={r.id} className="flex items-center gap-4 py-4">
                <Portrait person={r} className="size-14 shrink-0 rounded-full" />
                <div className="min-w-0 flex-1"><p className="font-bold text-navy">{r.name}</p><p className="text-sm">{r.exam} · {r.year}</p></div>
                <div className="text-right"><p className="font-serif text-lg font-semibold text-navy">{r.rank}</p><p className="text-sm">{r.score}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-4"><TextLink to="/results">See all sample results</TextLink></div>
        </div>
        <aside className="card self-start p-6" aria-labelledby="notice-title">
          <h2 id="notice-title" className="text-2xl font-semibold">Notice board</h2>
          <ul className="mt-3 divide-y divide-line">
            {notices.map((n) => (
              <li key={n.title}>
                <Link to={n.to} className="group block py-4">
                  <p className="text-xs font-bold text-rust">
                    <time dateTime={n.date}>{new Date(n.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</time> · {n.tag}
                  </p>
                  <p className="mt-1 font-bold text-navy group-hover:text-cobalt">{n.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section aria-label="Testimonials" className="border-y border-line bg-[#efe9dc] py-16">
        <div className="wrap max-w-3xl text-center">
          <DemoTag>Fictional testimonials</DemoTag>
          <figure aria-live="polite" className="mt-8 min-h-48">
            <blockquote className="font-serif text-2xl leading-relaxed text-navy sm:text-3xl">“{quote.quote}”</blockquote>
            <figcaption className="mt-5 text-sm"><strong className="text-navy">{quote.name}</strong> · {quote.role}</figcaption>
          </figure>
          <div className="mt-4 flex items-center justify-center gap-4">
            <button type="button" className="btn btn-outline !px-3" onClick={() => step(-1)} aria-label="Previous testimonial"><ChevronLeft aria-hidden="true" /></button>
            <span className="text-sm">{t + 1} of {testimonials.length}</span>
            <button type="button" className="btn btn-outline !px-3" onClick={() => step(1)} aria-label="Next testimonial"><ChevronRight aria-hidden="true" /></button>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 pt-20 lg:grid-cols-[.8fr_1.4fr]">
        <Heading eyebrow="FAQs" title="Before you enrol">Anything else? <Link to="/contact" className="font-bold text-cobalt underline">Ask the office</Link>.</Heading>
        <Faq items={faqs.slice(0, 5)} />
      </section>
      <CtaBand />
    </>
  )
}
