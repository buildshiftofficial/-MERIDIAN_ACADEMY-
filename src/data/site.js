// Edit contact details here. Everything below is deliberately non-working demo data.
export const site = {
  name: 'Meridian Academy',
  tagline: 'Learn With Purpose. Achieve With Confidence.',
  session: '2027–28',
  phone: '+910000000000',
  phoneLabel: '+91 00000 00000 (demo)',
  // Digits only, with country code, e.g. '9198XXXXXXXX'.
  // Left empty, WhatsApp opens with the message ready and lets the visitor pick a chat,
  // so the demo never messages a stranger.
  whatsapp: '',
  email: 'admissions@meridian.example',
  address: ['Meridian Academy (fictional)', 'Plot 00, Demonstration Road', 'India'],
  hours: 'Monday to Saturday, 9:00 am – 7:00 pm',
}

export const whatsappUrl = (text = 'Hello Meridian Academy, I would like to enquire about admissions.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
