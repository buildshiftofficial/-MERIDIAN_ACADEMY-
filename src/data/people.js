// ALL people, quotes, ranks and scores in this file are fictional demonstration data.
// To use a real (licensed) photo, put it in public/images/ and set photo: '/images/name.webp'.

export const faculty = [
  { id: 'ananya-rao', name: 'Dr. Ananya Rao', subject: 'Physics', role: 'Head of Physics', photo: '', look: { skin: '#b9784f', hair: '#1f1a1c', top: '#315fcb', bg: '#dfe6f5', style: 'bun', glasses: true },
    bio: 'Begins every chapter with something students can observe, and only then writes the equation.', qualifications: 'Placeholder: Ph.D. (Physics), university name to be added', experience: 'Placeholder: years of teaching' },
  { id: 'vikram-sethi', name: 'Vikram Sethi', subject: 'Mathematics', role: 'Senior Mathematics Faculty', photo: '', look: { skin: '#c68a5e', hair: '#2a211d', top: '#172b4d', bg: '#f3e2d2', style: 'short', beard: true },
    bio: 'Prefers three methods for one problem over three problems by one method.', qualifications: 'Placeholder: M.Sc. (Mathematics)', experience: 'Placeholder: years of teaching' },
  { id: 'farah-khan', name: 'Farah Khan', subject: 'Chemistry', role: 'Organic Chemistry Faculty', photo: '', look: { skin: '#d29a70', hair: '#33231f', top: '#d88a48', bg: '#e6ead9', style: 'long' },
    bio: 'Teaches reaction mechanisms as stories of where electrons want to go.', qualifications: 'Placeholder: M.Sc. (Chemistry), B.Ed.', experience: 'Placeholder: years of teaching' },
  { id: 'joseph-mathew', name: 'Joseph Mathew', subject: 'Biology', role: 'Head of Biology', photo: '', look: { skin: '#a96c47', hair: '#4a4648', top: '#2f6b5e', bg: '#e9e4f0', style: 'short', glasses: true },
    bio: 'Known for patient diagram work and short recall quizzes at the start of class.', qualifications: 'Placeholder: M.Sc. (Zoology)', experience: 'Placeholder: years of teaching' },
  { id: 'meera-iyer', name: 'Meera Iyer', subject: 'English', role: 'English & Communication', photo: '', look: { skin: '#c08259', hair: '#221b1b', top: '#8a3f4d', bg: '#f1e6c9', style: 'bob' },
    bio: 'Helps students write answers that are short, ordered and easy to mark.', qualifications: 'Placeholder: M.A. (English)', experience: 'Placeholder: years of teaching' },
  { id: 'arjun-bedi', name: 'Arjun Bedi', subject: 'Mental Ability', role: 'Foundation Programme Mentor', photo: '', look: { skin: '#d5a077', hair: '#1c1b22', top: '#4b5d7e', bg: '#dcebea', style: 'turban', beard: true },
    bio: 'Uses puzzles to get quieter students thinking aloud.', qualifications: 'Placeholder: B.Tech., teaching certification', experience: 'Placeholder: years of teaching' },
]

export const results = [
  { name: 'Aarav M.', exam: 'JEE Advanced', year: 2026, rank: 'Rank 1,240', score: '218 / 360' },
  { name: 'Ishita S.', exam: 'NEET', year: 2026, rank: 'Rank 2,815', score: '652 / 720' },
  { name: 'Kabir A.', exam: 'JEE Main', year: 2026, rank: '99.21 percentile', score: '231 / 300' },
  { name: 'Diya P.', exam: 'Class 12 Board', year: 2026, rank: 'Batch topper', score: '96.4%' },
  { name: 'Rohan K.', exam: 'Class 10 Board', year: 2026, rank: 'School merit list', score: '97.2%' },
  { name: 'Sana Q.', exam: 'NEET', year: 2025, rank: 'Rank 6,430', score: '628 / 720' },
  { name: 'Nikhil T.', exam: 'JEE Main', year: 2025, rank: '98.64 percentile', score: '209 / 300' },
  { name: 'Priya D.', exam: 'Class 12 Board', year: 2025, rank: 'District merit list', score: '95.8%' },
  { name: 'Harsh V.', exam: 'JEE Advanced', year: 2025, rank: 'Rank 3,572', score: '176 / 360' },
].map((r, i) => ({ ...r, id: i, look: faculty[i % faculty.length].look }))

export const testimonials = [
  { quote: 'The doubt hour changed how I studied. I stopped saving questions for later.', name: 'Ishita S.', role: 'NEET student, 2026 batch' },
  { quote: 'We received a clear report every month, including what still needed work.', name: 'Mr. Pradeep M.', role: 'Parent of a JEE student' },
  { quote: 'Small batches meant my teacher noticed when I had gone quiet.', name: 'Rohan K.', role: 'Class 10 Foundation, 2026' },
]
