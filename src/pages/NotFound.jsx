import { Link } from 'react-router-dom'
import { Seo } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <section className="wrap py-28 text-center">
      <Seo title="Page not found" description="The page you were looking for could not be found." />
      <p className="eyebrow">404</p>
      <h1 className="text-4xl font-semibold">This page is off the map</h1>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-primary">Go home</Link>
        <Link to="/courses" className="btn btn-outline">Browse courses</Link>
      </div>
    </section>
  )
}
