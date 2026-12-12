import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import './Contact.css'
import { profile } from '../data/profile'

const contactEmail = profile.email

type ContactError = {
  field: 'name' | 'message'
  message: string
}

export default function Contact() {
  const [error, setError] = useState<ContactError | null>(null)

  const nameInputRef = useRef<HTMLInputElement>(null)
  const messageInputRef = useRef<HTMLTextAreaElement>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!name) {
      setError({
        field: 'name',
        message: 'Please enter your name, not just spaces.',
      })

      nameInputRef.current?.focus()
      return
    }

    if (message.length < 10) {
      setError({
        field: 'message',
        message: 'Please write at least 10 characters in your message.',
      })

      messageInputRef.current?.focus()
      return
    }

    setError(null)

    const subject = encodeURIComponent('Portfolio enquiry')

    const body = encodeURIComponent(
      `Hi Chitra,\n\n${message}\n\nName: ${name}\nEmail: ${email}`,
    )

    window.location.href =
      `mailto:${contactEmail}?subject=${subject}&body=${body}`
  }

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-content">
        <div className="contact-copy">
          <p className="eyebrow">CONTACT</p>

          <h2 id="contact-heading">Let’s build something useful.</h2>

          <p className="contact-intro">
            Have a project idea, a question, or an opportunity?
            I’d love to hear from you.
          </p>

          <a className="contact-email" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
          onInput={() => setError(null)}
        >
          <p className="contact-note">All fields are required.</p>

          <label htmlFor="contact-name">Your name</label>
          <input
            ref={nameInputRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            aria-invalid={error?.field === 'name'}
            aria-describedby={
              error?.field === 'name' ? 'contact-error' : undefined
            }
          />

          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />

          <label htmlFor="contact-message">
            Message (10–1,000 characters)
          </label>
          <textarea
            ref={messageInputRef}
            id="contact-message"
            name="message"
            rows={5}
            required
            minLength={10}
            maxLength={1000}
            aria-invalid={error?.field === 'message'}
            aria-describedby={
              error?.field === 'message' ? 'contact-error' : undefined
            }
          />

          {error && (
            <p id="contact-error" className="contact-error" role="alert">
              {error.message}
            </p>
          )}

          <button
            className="button button-primary"
            type="submit"
            aria-describedby="contact-note"
          >
            Open email draft
          </button>

          <p id="contact-note" className="contact-note">
            Opens your email app. Review the draft and send it there.
            If nothing opens, copy the email address alongside into
            your email service.
          </p>
        </form>
      </div>
    </section>
  )
}