export const categories = ['All', 'Engineering', 'Medical', 'Foundation', 'Test Series']
export const classes = ['All classes', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Class 12 pass']

export const courses = [
  {
    slug: 'jee-main-advanced', title: 'JEE Main & Advanced', category: 'Engineering',
    summary: 'A two-year programme that builds concepts first, then speed and exam temperament.',
    description: 'For students aiming at engineering entrance. Class 11 lays the groundwork in Physics, Chemistry and Mathematics; Class 12 moves into multi-concept problems, timed papers and revision alongside board preparation.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'], duration: '2 years', target: 'Class 11 entrants',
    classes: ['Class 11', 'Class 12'],
    batches: [
      { name: 'Morning', time: 'Mon–Sat, 7:00–10:00 am', size: 35, starts: '5 April 2027' },
      { name: 'Evening', time: 'Mon–Sat, 4:30–7:30 pm', size: 35, starts: '12 April 2027' },
    ],
    structure: [
      ['Term 1', 'Mechanics, mole concept, algebra and trigonometry. Weekly chapter tests.'],
      ['Term 2', 'Thermodynamics, bonding, coordinate geometry. First cumulative papers.'],
      ['Term 3', 'Electromagnetism, organic chemistry, calculus. Advanced-level problem sessions.'],
      ['Term 4', 'Full-syllabus revision, mock papers and one-to-one error analysis.'],
    ],
  },
  {
    slug: 'neet-preparation', title: 'NEET Preparation', category: 'Medical',
    summary: 'NCERT-centred Biology, with steady practice in Physics and Chemistry.',
    description: 'For students preparing for medical entrance. Line-by-line NCERT reading, diagram practice and regular recall tests sit beside numerical practice in Physics and Chemistry.',
    subjects: ['Physics', 'Chemistry', 'Botany', 'Zoology'], duration: '2 years, or 1 year for repeaters', target: 'Class 11 entrants and Class 12 pass students',
    classes: ['Class 11', 'Class 12', 'Class 12 pass'],
    batches: [
      { name: 'Morning', time: 'Mon–Sat, 7:00–10:30 am', size: 40, starts: '5 April 2027' },
      { name: 'Repeater (day)', time: 'Mon–Sat, 10:30 am–3:30 pm', size: 40, starts: '14 June 2027' },
    ],
    structure: [
      ['Phase 1', 'Cell biology, plant and animal kingdoms, basic physical chemistry.'],
      ['Phase 2', 'Physiology, mechanics and organic foundations with weekly recall tests.'],
      ['Phase 3', 'Genetics, ecology, electrodynamics. Assertion–reason practice.'],
      ['Phase 4', 'Full-length mock papers in exam timing, followed by review clinics.'],
    ],
  },
  {
    slug: 'foundation-11-12', title: 'Class 11–12 Foundation', category: 'Foundation',
    summary: 'Board-focused teaching for Science students, with room to explore entrance exams.',
    description: 'For Science students who want strong board results and a sound base, without committing to an intensive entrance programme from day one.',
    subjects: ['Physics', 'Chemistry', 'Mathematics or Biology', 'English'], duration: '1 or 2 years', target: 'Class 11 and 12 Science',
    classes: ['Class 11', 'Class 12'],
    batches: [{ name: 'Evening', time: 'Mon, Wed, Fri, 4:00–7:00 pm', size: 30, starts: '7 April 2027' }],
    structure: [
      ['Concept classes', 'Chapter-wise teaching mapped to the school board syllabus.'],
      ['Practice', 'Numericals, derivations and lab-record guidance.'],
      ['Writing', 'Answer presentation and previous-year board questions.'],
      ['Review', 'Pre-board papers and individual feedback.'],
    ],
  },
  {
    slug: 'foundation-9-10', title: 'Class 9–10 Foundation', category: 'Foundation',
    summary: 'Unhurried work on Maths, Science and reasoning while habits are still forming.',
    description: 'For younger students who need clear fundamentals and good study habits before senior school. Includes reasoning practice for scholarship and olympiad-style papers.',
    subjects: ['Mathematics', 'Science', 'English', 'Mental Ability'], duration: '1 or 2 years', target: 'Class 9 and 10',
    classes: ['Class 9', 'Class 10'],
    batches: [
      { name: 'Evening', time: 'Tue, Thu, Sat, 4:30–6:30 pm', size: 25, starts: '6 April 2027' },
      { name: 'Weekend', time: 'Sat–Sun, 9:00 am–1:00 pm', size: 25, starts: '10 April 2027' },
    ],
    structure: [
      ['Understand', 'Concept lessons with demonstrations and worked examples.'],
      ['Apply', 'Guided worksheets and doubt hours.'],
      ['Stretch', 'Reasoning and olympiad-style problem sets.'],
      ['Reflect', 'Monthly progress report and parent meeting each term.'],
    ],
  },
  {
    slug: 'competitive-test-series', title: 'Competitive Exam Test Series', category: 'Test Series',
    summary: 'Timed mock papers with analysis, for JEE and NEET aspirants studying anywhere.',
    description: 'A stand-alone testing programme for Class 12 and repeat students. Each paper is followed by a topic-wise report and a discussion session.',
    subjects: ['JEE pattern (PCM)', 'NEET pattern (PCB)'], duration: '6 months', target: 'Class 12 and Class 12 pass',
    classes: ['Class 12', 'Class 12 pass'],
    batches: [{ name: 'Weekend', time: 'Sundays, 9:00 am–12:30 pm', size: 60, starts: '3 January 2027' }],
    structure: [
      ['Part tests', 'Eight papers on grouped chapters.'],
      ['Half syllabus', 'Four cumulative papers.'],
      ['Full mocks', 'Ten papers in the latest announced exam pattern.'],
      ['Analysis', 'Score, accuracy and time-use report after every paper.'],
    ],
  },
]

export const getCourse = (slug) => courses.find((c) => c.slug === slug)
