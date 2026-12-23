import { BookOpen, Compass, MessagesSquare, Users } from 'lucide-react'
import { CtaBand, DemoTag, Heading, PageHero, Seo, TextLink } from '../components/ui.jsx'
import { ClassroomScene } from '../components/Art.jsx'
import { method } from '../data/content.js'

const values = [
  [Compass, 'Direction before speed', 'Each student leaves the first meeting knowing the goal and the next step.'],
  [BookOpen, 'Fundamentals stay central', 'Shortcuts are taught only after the long way is understood.'],
  [MessagesSquare, 'Honest feedback', 'Reports say what improved and what did not, in plain words.'],
  [Users, 'Families included', 'Parents hear from us on a schedule, not only when something is wrong.'],
]

export default function About() {
  return (
    <>
      <Seo title="About Us" description="The teaching approach, values and campus life at Meridian Academy, a fictional coaching institute." />
      <PageHero eyebrow="About us" title="An academy built around the student who has a question">
        Meridian Academy is a fictional institute, imagined for students from Class 9 to repeat-year aspirants who want serious preparation without being lost in a crowd.
      </PageHero>
      <section className="wrap grid gap-12 py-20 lg:grid-cols-2">
        <div>
          <Heading eyebrow="Our purpose" title="A meridian is a line you can measure from" />
          <p className="mt-5 leading-relaxed">We want every student to have that reference point: a clear picture of what they know today, where they are heading and how far remains. Teaching, testing and mentoring are arranged around it.</p>
          <p className="mt-4 leading-relaxed">Competitive exams ask a great deal of teenagers. Our timetables leave room for school, revision and rest, and mentors watch for students who are struggling quietly.</p>
          <div className="mt-6"><TextLink to="/faculty">Meet the teachers</TextLink></div>
        </div>
        <ClassroomScene className="aspect-[10/7] w-full self-center rounded-2xl" />
      </section>
      <section className="bg-white py-20">
        <div className="wrap">
          <Heading eyebrow="What we hold to" title="Four commitments" />
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {values.map(([Icon, title, text]) => (
              <li key={title} className="flex gap-5 border-t border-line py-7">
                <Icon className="shrink-0 text-cobalt" size={28} aria-hidden="true" />
                <div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 leading-relaxed">{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Heading eyebrow="A week here" title="How learning is organised" />
          <DemoTag className="mt-5">Illustrative institute description</DemoTag>
        </div>
        <ol className="border-l-2 border-orange pl-8">
          {method.map(([name, text], i) => (
            <li key={name} className="pb-8 last:pb-0"><h3 className="text-xl font-semibold">{i + 1}. {name}</h3><p className="mt-1">{text}</p></li>
          ))}
        </ol>
      </section>
      <CtaBand />
    </>
  )
}
