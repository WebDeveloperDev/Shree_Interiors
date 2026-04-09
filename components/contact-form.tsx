'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

export default function ContactForm() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const form = e.currentTarget
    const data = new FormData(form)
    const name = data.get('name') as string
    const phone = data.get('phone') as string
    const email = data.get('email') as string
    const message = data.get('message') as string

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
      form.reset()
    }
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="text-center py-10 bg-secondary rounded-xl border border-border">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
          <span className="text-green-600 text-2xl font-bold">✓</span>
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
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-foreground mb-1.5 block">
            Full Name <span className="text-destructive">*</span>
          </label>
          <Input id="name" name="name" placeholder="Your Name" required className="bg-background" />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium text-foreground mb-1.5 block">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            required
            className="bg-background"
          />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-foreground mb-1.5 block">
          Email Address
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          className="bg-background"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-foreground mb-1.5 block">
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your project or requirements..."
          rows={5}
          className="bg-background resize-none"
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {loading ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  )
}
