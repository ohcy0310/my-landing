import { useState } from 'react'
import { content } from '../content.js'

const STORAGE_KEY = 'waitlist-emails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(saved)
      ? saved.filter((email) => typeof email === 'string')
      : []
  } catch {
    return []
  }
}

function Waitlist() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [registeredCount, setRegisteredCount] = useState(
    () => readEmails().length,
  )

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(content.waitlist.error)
      return
    }

    try {
      const savedEmails = readEmails()
      const nextEmails = savedEmails.includes(normalizedEmail)
        ? savedEmails
        : [...savedEmails, normalizedEmail]

      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
      setRegisteredCount(nextEmails.length)
      setMessage(content.waitlist.done)
      setEmail('')
    } catch {
      setMessage(content.waitlist.error)
    }
  }

  return (
    <section
      className="section waitlist-section"
      id={content.waitlist.id}
      aria-labelledby="waitlist-title"
    >
      <div className="waitlist-copy">
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2 id="waitlist-title">{content.waitlist.title}</h2>
        <p>{content.waitlist.description}</p>
      </div>

      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="waitlist-email">{content.waitlist.emailLabel}</label>
        <div className="waitlist-controls">
          <input
            id="waitlist-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={content.waitlist.emailPlaceholder}
            autoComplete="email"
            aria-describedby="waitlist-message"
          />
          <button className="button button-light" type="submit">
            {content.waitlist.submit}
          </button>
        </div>
        <p
          className="waitlist-message"
          id="waitlist-message"
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
        <p className="waitlist-count">
          {content.waitlist.countLabel.replace(
            '{count}',
            String(registeredCount),
          )}
        </p>
      </form>
    </section>
  )
}

export default Waitlist
