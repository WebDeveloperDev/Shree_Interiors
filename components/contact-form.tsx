'use client'

import { useEffect, useState } from 'react'
import { Mail, MessageSquareText, Phone, UserRound } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

const DRAFT_KEY = 'shree-interiors-contact-form-draft'

const emptyDraft = {
  name: '',
  phone: '',
  email: '',
  message: '',
}

export default function ContactForm() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [draft, setDraft] = useState(emptyDraft)

  useEffect(() => {
    try {
      const savedDraft = window.localStorage.getItem(DRAFT_KEY)

      if (savedDraft) {
        setDraft({
          ...emptyDraft,
          ...JSON.parse(savedDraft),
        })
      }
    } catch {
      window.localStorage.removeItem(DRAFT_KEY)
    }
  }, [])

  useEffect(() => {
    const hasDraft = Object.values(draft).some((value) => value.trim().length > 0)

    if (!hasDraft) {
      window.localStorage.removeItem(DRAFT_KEY)
      return
    }

    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
  }, [draft])

  function resetDraft() {
    setDraft(emptyDraft)
    window.localStorage.removeItem(DRAFT_KEY)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const name = draft.name
    const phone = draft.phone
    const email = draft.email
    const message = draft.message

    if (!name.trim() || !phone.trim()) {
      setError('Name and Phone are required.')
      setLoading(false)
      return
    }

    const supabase = createClient()
    const { error: dbError } = await supabase.from('inquiries').insert({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || null,
      message: message.trim() || null,
      source_type: 'contact',
    })

    if (dbError) {
      setError('Something went wrong. Please try again or WhatsApp us directly.')
    } else {
      setSubmitted(true)
      resetDraft()
    }
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="rounded-[24px] border border-border bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <span className="text-2xl font-bold">✓</span>
        </div>
        <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
          Message Received!
        </h3>
        <p className="text-sm text-muted-foreground">
          We will get back to you within 24 hours.
        </p>
        <Button
          className="mt-4 bg-primary text-primary-foreground"
          onClick={() => setSubmitted(false)}
        >
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
            Full Name <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <UserRound size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="name"
              name="name"
              placeholder="Your Name"
              required
              value={draft.name}
              onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
              className="h-12 rounded-xl border-border bg-white pl-11 shadow-sm focus-visible:border-primary focus-visible:ring-primary/15"
            />
          </div>
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <Phone size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              required
              value={draft.phone}
              onChange={(event) => setDraft((current) => ({ ...current, phone: event.target.value }))}
              className="h-12 rounded-xl border-border bg-white pl-11 shadow-sm focus-visible:border-primary focus-visible:ring-primary/15"
            />
          </div>
        </div>
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
          Email Address
        </label>
        <div className="relative">
          <Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={draft.email}
            onChange={(event) => setDraft((current) => ({ ...current, email: event.target.value }))}
            className="h-12 rounded-xl border-border bg-white pl-11 shadow-sm focus-visible:border-primary focus-visible:ring-primary/15"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
          Message
        </label>
        <div className="relative">
          <MessageSquareText size={16} className="pointer-events-none absolute left-4 top-4 text-muted-foreground" />
          <Textarea
            id="message"
            name="message"
            placeholder="Tell us about your project or requirements..."
            rows={5}
            value={draft.message}
            onChange={(event) => setDraft((current) => ({ ...current, message: event.target.value }))}
            className="min-h-[140px] resize-none rounded-xl border-border bg-white pl-11 pt-3.5 shadow-sm focus-visible:border-primary focus-visible:ring-primary/15"
          />
        </div>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button
        type="submit"
        disabled={loading}
        className="h-12 w-full rounded-full bg-primary text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg"
      >
        {loading ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  )
}
