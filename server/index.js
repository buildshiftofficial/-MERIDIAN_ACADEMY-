import { readFile } from 'node:fs/promises'
import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import pg from 'pg'

const { DATABASE_URL, ALLOWED_ORIGINS = 'http://localhost:5173', PORT = 10000 } = process.env
if (!DATABASE_URL) {
  console.error('DATABASE_URL is not set. See README.md.')
  process.exit(1)
}

// Neon certificates are valid, so verify them fully.
const pool = new pg.Pool({ connectionString: DATABASE_URL.replace('sslmode=require', 'sslmode=verify-full'), max: 5 })
// Neon closes idle connections; without this handler that would crash the process.
pool.on('error', (err) => console.error('Idle database connection closed:', err.message))

// Keep in step with src/data/courses.js
const batches = {
  'jee-main-advanced': ['Morning', 'Evening'],
  'neet-preparation': ['Morning', 'Repeater (day)'],
  'foundation-11-12': ['Evening'],
  'foundation-9-10': ['Evening', 'Weekend'],
  'competitive-test-series': ['Weekend'],
}
const classes = ['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Class 12 pass']
const namePattern = /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,59}$/u
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phonePattern = /^(\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/
const text = (v) => (typeof v === 'string' ? v.trim() : '')
const isEmail = (v) => v.length <= 254 && emailPattern.test(v)

const app = express()
app.set('trust proxy', 1) // Render sits behind a proxy
app.disable('x-powered-by')
const origins = ALLOWED_ORIGINS.split(',').map((o) => o.trim().replace(/\/$/, '')).filter(Boolean)
app.use(cors({ origin: origins }))
app.use(express.json({ limit: '10kb' }))

// Does not query the database, so health checks let Neon go to sleep.
app.get('/health', (req, res) => res.json({ ok: true }))

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many requests. Try again later.' } })

app.post('/api/enquiries', limiter, async (req, res, next) => {
  try {
    const b = req.body ?? {}
    if (text(b.website)) return res.status(201).json({ ok: true }) // honeypot: bots fill hidden fields
    const d = Object.fromEntries(['student', 'parent', 'phone', 'email', 'currentClass', 'course', 'batch', 'message'].map((k) => [k, text(b[k])]))
    const errors = {}
    if (!namePattern.test(d.student)) errors.student = 'Enter a valid student name.'
    if (!namePattern.test(d.parent)) errors.parent = 'Enter a valid parent name.'
    if (!phonePattern.test(d.phone)) errors.phone = 'Enter a 10-digit Indian mobile number.'
    if (!isEmail(d.email)) errors.email = 'Enter a valid email address.'
    if (!classes.includes(d.currentClass)) errors.currentClass = 'Select the current class.'
    if (!Object.hasOwn(batches, d.course)) errors.course = 'Select a course.'
    else if (!batches[d.course].includes(d.batch)) errors.batch = 'Select a preferred batch.'
    if (d.message.length > 500) errors.message = 'Keep the message under 500 characters.'
    if (Object.keys(errors).length) return res.status(400).json({ errors })

    await pool.query(
      `INSERT INTO enquiries (student, parent, phone, email, current_class, course, batch, message, demo)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [d.student, d.parent, d.phone, d.email, d.currentClass, d.course, d.batch, d.message, b.demo === true],
    )
    res.status(201).json({ ok: true })
  } catch (err) {
    next(err)
  }
})

app.post('/api/subscribe', limiter, async (req, res, next) => {
  try {
    const email = text(req.body?.email).toLowerCase()
    if (!isEmail(email)) return res.status(400).json({ errors: { email: 'Enter a valid email address.' } })
    await pool.query('INSERT INTO subscribers (email) VALUES ($1) ON CONFLICT DO NOTHING', [email])
    res.status(201).json({ ok: true })
  } catch (err) {
    next(err)
  }
})

app.use((req, res) => res.status(404).json({ error: 'Not found' }))
app.use((err, req, res, next) => {
  console.error(err.message)
  const status = err.status && err.status < 500 ? err.status : 500
  res.status(status).json({ error: status === 500 ? 'Something went wrong.' : 'Invalid request.' })
})

await pool.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'))
app.listen(PORT, () => console.log(`API listening on ${PORT}. Allowed origins: ${origins.join(', ')}`))
