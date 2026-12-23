import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

const About = lazy(() => import('./pages/About.jsx'))
const Courses = lazy(() => import('./pages/Courses.jsx'))
const CourseDetails = lazy(() => import('./pages/CourseDetails.jsx'))
const Faculty = lazy(() => import('./pages/Faculty.jsx'))
const Results = lazy(() => import('./pages/Results.jsx'))
const Admissions = lazy(() => import('./pages/Admissions.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Portal = lazy(() => import('./pages/Portal.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:slug" element={<CourseDetails />} />
        <Route path="faculty" element={<Faculty />} />
        <Route path="results" element={<Results />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="contact" element={<Contact />} />
        <Route path="student-portal" element={<Portal />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
