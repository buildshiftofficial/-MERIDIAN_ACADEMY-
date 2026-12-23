const base = (import.meta.env.VITE_API_URL || '').trim().replace(/\/$/, '')

/** False in demo mode: no API configured, so nothing leaves the browser. */
export const hasApi = Boolean(base)

/** A free Render service sleeps when idle; this starts waking it before the visitor submits. */
export const wakeApi = () => { if (hasApi) fetch(`${base}/health`).catch(() => {}) }

export async function post(path, data) {
  if (!hasApi) return
  const res = await fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(90_000),
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw Object.assign(new Error('Request failed'), { fields: body.errors })
  }
}
