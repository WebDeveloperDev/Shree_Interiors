'use client'

import { MessageCircle } from 'lucide-react'

interface WhatsAppButtonProps {
  message?: string
  label?: string
  className?: string
  variant?: 'fab' | 'inline'
}

export default function WhatsAppButton({
  message = 'Hello, I am interested in your interior services.',
  label = 'Chat on WhatsApp',
  className = '',
  variant = 'fab',
}: WhatsAppButtonProps) {
  const encoded = encodeURIComponent(message)
  const href = `https://wa.me/917389766396?text=${encoded}`

  if (variant === 'fab') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1ebe5d] transition-all hover:scale-105 ${className}`}
      >
        <MessageCircle size={26} fill="white" />
      </a>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-[#1ebe5d] transition-all hover:scale-105 shadow-sm ${className}`}
    >
      <MessageCircle size={16} fill="white" />
      {label}
    </a>
  )
}
