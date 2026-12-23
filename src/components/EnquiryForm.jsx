import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, CheckCircle2, MessageCircle, Phone } from 'lucide-react'
import { courses } from '../data/courses.js'
import { site, whatsappUrl } from '../data/site.js'
import { hasApi, post, wakeApi } from '../lib/api.js'

const empty = { student: '', parent: '', phone: '', email: '', currentClass: '', course: '', batch: '', message: '', demo: false }

const validName = (v) => /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,59}$/u.test(v.trim())
const rules = {
  student: (v) => (validName(v) ? '' : 'Enter the student’s name (letters only, at least 2).'),
  parent: (v) => (validName(v) ? '' : 'Enter a parent or guardian’s name.'),
  phone: (v) => (/^(\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/.test(v.trim()) ? '' : 'Enter a 10-digit Indian mobile number.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address.'),
  currentClass: (v) => (v ? '' : 'Select the current class.'),
  course: (v) => (v ? '' : 'Select a course.'),
  batch: (v) => (v ? '' : 'Select a preferred batch.'),
  message: (v) => (v.length <= 500 ? '' : 'Keep the message under 500 characters.'),
}

export default function EnquiryForm() {
  const [params] = useSearchParams()
  const preset = () => ({
    ...empty,
    course: courses.some((c) => c.slug === params.get('course')) ? params.get('course') : '',
    demo: params.get('type') === 'demo',
  })
  const [values, setValues] = useState(preset)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | invalid | sending | sent | failed
  const [sent, setSent] = useState(null)
  const statusRef = useRef(null)
  const trap = useRef(null)

  useEffect(wakeApi, [])

  // Links such as “Book a Free Demo” can change the query while this form is mounted.
  useEffect(() => {
    const next = preset()
    setValues((v) => ({ ...v, course: next.course || v.course, demo: next.demo || v.demo }))
  }, [params])
  useEffect(() => { if (status === 'sent' || status === 'failed') statusRef.current?.focus() }, [status])

  const course = courses.find((c) => c.slug === values.course)
  const batchOptions = course ? course.batches.map((b) => b.name) : ['Morning', 'Evening', 'Weekend']

  const change = (e) => {
    const { name, type, value, checked } = e.target
    const next = type === 'checkbox' ? checked : value
    setValues((v) => ({ ...v, [name]: next, ...(name === 'course' ? { batch: '' } : {}) }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: rules[name](next) }))
    if (status === 'invalid') setStatus('idle')
  }
  const blur = (e) => {
    const { name, value } = e.target
    if (rules[name] && value) setErrors((er) => ({ ...er, [name]: rules[name](value) }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const found = Object.fromEntries(Object.entries(rules).map(([k, rule]) => [k, rule(values[k])]).filter(([, m]) => m))
    setErrors(found)
    if (Object.keys(found).length) {
      setStatus('invalid')
      form.elements[Object.keys(found)[0]].focus()
      return
    }
    setStatus('sending')
    try {
      await post('/api/enquiries', { ...values, website: trap.current.value })
      setSent({ ...values, courseTitle: course.title })
      setStatus('sent')
    } catch (err) {
      if (err.fields) setErrors(err.fields)
      setStatus(err.fields ? 'invalid' : 'failed')
    }
  }

  if (status === 'sent') {
    const text = `Hello Meridian Academy. ${sent.demo ? 'I would like a free demo class.' : 'Admission enquiry.'}\nStudent: ${sent.student}\nParent: ${sent.parent}\nPhone: ${sent.phone}\nEmail: ${sent.email}\nClass: ${sent.currentClass}\nCourse: ${sent.courseTitle}\nBatch: ${sent.batch}${sent.message ? `\nMessage: ${sent.message}` : ''}`
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="card p-8">
        <CheckCircle2 className="text-emerald-700" size={40} aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold">{sent.demo ? 'Demo class request' : 'Enquiry'} {hasApi ? 'received' : 'checked'}: {sent.student}</h3>
        <p className="mt-3">
          {hasApi ? 'Your request is saved for ' : 'All details are valid for '}<strong>{sent.courseTitle}</strong>, {sent.batch} batch.{' '}
          {hasApi ? 'Meridian Academy is fictional, so no counsellor will call.' : <>This is a demonstration website, so <strong>nothing has been sent or stored</strong>.</>} You can carry the details to WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn bg-[#146c43] text-white hover:bg-[#0f5534]" href={whatsappUrl(text)} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Continue on WhatsApp</a>
          <button type="button" className="btn btn-outline" onClick={() => { setValues(empty); setErrors({}); setStatus('idle') }}>New enquiry</button>
        </div>
      </div>
    )
  }

  const field = (name, label, props = {}, options) => {
    const Tag = options ? 'select' : props.rows ? 'textarea' : 'input'
    return (
      <div className={props.rows ? 'sm:col-span-2' : ''}>
        <label htmlFor={name} className="label">{label}</label>
        <Tag id={name} name={name} value={values[name]} onChange={change} onBlur={blur} className="field"
          aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} {...props}>
          {options && <>
            <option value="">Select…</option>
            {options.map((o) => (Array.isArray(o) ? <option key={o[0]} value={o[0]}>{o[1]}</option> : <option key={o}>{o}</option>))}
          </>}
        </Tag>
        {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-sm font-semibold text-red-700">{errors[name]}</p>}
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="card p-6 sm:p-8">
      {hasApi && <p className="mb-5 rounded-md bg-[#fbf0e4] p-3 text-sm font-semibold text-navy">Demo website: what you submit is stored in the site owner’s database. Please do not enter real personal details.</p>}
      <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-5 sm:grid-cols-2">
        {field('student', 'Student name', { autoComplete: 'name' })}
        {field('parent', 'Parent name')}
        {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '98XXXXXXXX' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {field('currentClass', 'Current class', {}, ['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Class 12 pass'])}
        {field('course', 'Interested course', {}, courses.map((c) => [c.slug, c.title]))}
        {field('batch', 'Preferred batch', {}, batchOptions)}
        {field('message', 'Message (optional)', { rows: 4 })}
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm font-bold text-navy">
        <input type="checkbox" name="demo" checked={values.demo} onChange={change} className="mt-0.5 size-5 accent-cobalt" />
        Request a free demo class
      </label>
      {(status === 'invalid' || status === 'failed') && (
        <p ref={status === 'failed' ? statusRef : null} tabIndex={-1} role="alert" className="mt-5 flex gap-2 rounded-md bg-red-50 p-3 text-sm font-semibold text-red-800">
          <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
          {status === 'invalid' ? 'Please correct the highlighted fields.' : 'The enquiry could not be sent. Please try again or call us.'}
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending… this can take a minute' : values.demo ? 'Request demo class' : 'Submit enquiry'}
        </button>
        <a className="btn btn-outline" href={`tel:${site.phone}`}><Phone size={18} aria-hidden="true" /> Click to call</a>
        <a className="btn btn-outline" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>
      </div>
    </form>
  )
}
