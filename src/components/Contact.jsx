import { useState } from 'react'
import Section from './Section'
import { links } from '../profile'

const EMPTY = { name: '', email: '', message: '', website: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState({ type: 'idle' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus({ type: 'sending' })
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        // Only 4xx messages are written for visitors
        throw new Error(res.status < 500 ? data.message : '')
      }
      setForm(EMPTY)
      setStatus({ type: 'sent', text: 'Thank you. Your message was sent.' })
    } catch (err) {
      const known = err instanceof TypeError ? '' : err.message
      setStatus({ type: 'error', text: known || 'The message was not sent. Please use the email link instead.' })
    }
  }

  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="max-w-md text-lg leading-relaxed">
            I am open to freelance work and collaborations. Send a message here, or reach me on:
          </p>
          <ul className="mt-6 space-y-3 text-lg">
            <li><a className="text-white underline underline-offset-4 hover:text-accent" href={links.email}>Email</a></li>
            <li><a className="text-white underline underline-offset-4 hover:text-accent" href={links.linkedin}>LinkedIn</a></li>
            <li><a className="text-white underline underline-offset-4 hover:text-accent" href={links.github}>GitHub</a></li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="panel space-y-4 p-6">
          <label className="block">Name
            <input className="field" name="name" value={form.name} onChange={handleChange} maxLength={80} autoComplete="name" required />
          </label>
          <label className="block">Email
            <input className="field" type="email" name="email" value={form.email} onChange={handleChange} maxLength={120} autoComplete="email" required />
          </label>
          <label className="block">Message
            <textarea className="field" name="message" rows={5} value={form.message} onChange={handleChange} maxLength={2000} required />
          </label>
          <input name="website" value={form.website} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="button button-main disabled:opacity-60" disabled={status.type === 'sending'}>
            {status.type === 'sending' ? 'Sending...' : 'Send message'}
          </button>
          <p role="status" className={status.type === 'error' ? 'text-red-300' : 'text-green-300'}>{status.text}</p>
        </form>
      </div>
    </Section>
  )
}
