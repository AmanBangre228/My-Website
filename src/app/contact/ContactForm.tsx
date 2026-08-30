'use client'

import { useActionState } from 'react'
import { submitContactForm } from '@/app/actions/contact'
import { MagneticButton } from '@/components/ui/MagneticButton'
import styles from './page.module.css'

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, null)

  return (
    <form className={styles.form} aria-label="Contact form" noValidate action={formAction}>
      <div className={styles.formGroup}>
        <label className={`text-label ${styles.formLabel}`} htmlFor="name">
          Your name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className={styles.formInput}
          placeholder="Alex Johnson"
          autoComplete="name"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label className={`text-label ${styles.formLabel}`} htmlFor="email">
          Email address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          className={styles.formInput}
          placeholder="alex@company.com"
          autoComplete="email"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label className={`text-label ${styles.formLabel}`} htmlFor="message">
          Your message
        </label>
        <textarea
          id="message"
          name="message"
          className={styles.formTextarea}
          placeholder=""
          rows={5}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label className={`text-label ${styles.formLabel}`} htmlFor="intent">
          What’s on your mind?
        </label>
        <select id="intent" name="intent" className={styles.formInput}>
          <option value="project">Project</option>
          <option value="collaboration">Collaboration</option>
          <option value="idea">Idea</option>
          <option value="hello">Just saying hello</option>
        </select>
      </div>

      <MagneticButton className={styles.submitWrapper}>
        <button
          type="submit"
          id="contact-submit"
          className={styles.submit}
          data-cursor="expand"
          disabled={isPending}
          style={{ opacity: isPending ? 0.7 : 1, cursor: isPending ? 'not-allowed' : 'none' }}
        >
          {isPending ? 'Sending...' : 'Send message'}
          {!isPending && <span aria-hidden="true">→</span>}
        </button>
      </MagneticButton>

      {state?.success && (
        <div className={styles.successMessage}>
          {state.message}
        </div>
      )}
      {state?.error && (
        <div className={styles.errorMessage}>
          {state.error}
        </div>
      )}
    </form>
  )
}
