import { h } from 'preact'
import { useState } from 'preact/hooks'

const FORMSPREE_URL = 'https://formspree.io/f'

const socialLinks = [
  { href: 'https://github.com/Nicolaegisca', icon: 'fab fa-github', label: 'GitHub' },
  { href: 'https://linkedin.com/in/nicolae-gisca', icon: 'fab fa-linkedin-in', label: 'LinkedIn' },
  { href: 'mailto:hello@example.com', icon: 'fas fa-envelope', label: 'Email' },
]

const Contact = () => {
  const formId = import.meta.env.VITE_FORMSPREE_FORM_ID
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formId) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(`${FORMSPREE_URL}/${formId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _replyto: formData.email,
        }),
      })
      if (res.ok) {
        setFormData({ name: '', email: '', message: '' })
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-[var(--color-fg)] md:text-3xl">
          <span className="text-[var(--color-accent)]">/</span> Get in touch
        </h2>
        <p className="mt-3 max-w-xl text-[var(--color-denary)]">
          Have a project in mind or want to say hi? Send me a message or reach out on socials.
        </p>

        <div className="mt-12 flex flex-col gap-16 lg:flex-row lg:gap-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
              Socials
            </p>
            <ul className="mt-4 flex flex-wrap gap-6">
              {socialLinks.map(({ href, icon, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[var(--color-denary)] transition hover:text-[var(--color-accent)]"
                    aria-label={label}
                  >
                    <i className={`${icon} text-xl`} />
                    <span className="text-sm">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 flex-1 max-w-md">
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
              Say hello
            </p>
            {status === 'success' ? (
              <div className="mt-4 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-green-400 text-sm">
                Thanks! I'll get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onInput={handleChange}
                  required
                  disabled={status === 'sending'}
                  className="rounded-lg border border-[var(--color-quinary)] bg-[var(--color-secondary)] px-4 py-3 text-[var(--color-fg)] placeholder-[var(--color-septenary)] outline-none focus:border-[var(--color-accent)] disabled:opacity-60"
                  aria-label="Your name"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onInput={handleChange}
                  required
                  disabled={status === 'sending'}
                  className="rounded-lg border border-[var(--color-quinary)] bg-[var(--color-secondary)] px-4 py-3 text-[var(--color-fg)] placeholder-[var(--color-septenary)] outline-none focus:border-[var(--color-accent)] disabled:opacity-60"
                  aria-label="Your email"
                />
                <textarea
                  name="message"
                  placeholder="Your message"
                  value={formData.message}
                  onInput={handleChange}
                  required
                  rows={4}
                  disabled={status === 'sending'}
                  className="rounded-lg border border-[var(--color-quinary)] bg-[var(--color-secondary)] px-4 py-3 text-[var(--color-fg)] placeholder-[var(--color-septenary)] outline-none focus:border-[var(--color-accent)] disabled:opacity-60 resize-none"
                  aria-label="Message"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="rounded-lg bg-[var(--color-accent)] py-3 font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent-hover)] disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
            {status === 'error' && (
              <p className="mt-2 text-sm text-red-400">
                {formId ? 'Something went wrong. Try again.' : 'Add VITE_FORMSPREE_FORM_ID to .env to enable the form.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
