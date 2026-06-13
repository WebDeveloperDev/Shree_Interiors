'use client'

const WHATSAPP_NUMBER = '917000956410'

export function WhatsAppMark({ size = 24, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        fill="currentColor"
        d="M19.11 17.38c-.28-.14-1.66-.82-1.92-.92-.26-.1-.45-.14-.64.14-.19.28-.74.92-.9 1.11-.17.19-.33.21-.61.07-.28-.14-1.18-.43-2.25-1.37-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.33.42-.5.14-.17.19-.28.28-.47.09-.19.05-.35-.02-.5-.07-.14-.64-1.54-.88-2.11-.23-.55-.48-.48-.64-.49h-.55c-.19 0-.5.07-.76.35-.26.28-1 1-1 2.44s1.03 2.82 1.17 3.01c.14.19 2.03 3.1 4.92 4.35.69.3 1.23.48 1.66.62.7.22 1.34.19 1.85.12.56-.08 1.66-.68 1.89-1.33.23-.65.23-1.2.16-1.33-.07-.14-.26-.21-.54-.35z"
      />
      <path
        fill="currentColor"
        d="M16.04 3C9.4 3 4 8.36 4 14.98c0 2.31.66 4.56 1.92 6.5L4 29l7.72-1.9a12.98 12.98 0 0 0 6.32 1.63h.01C24.66 28.73 30 23.37 30 16.75 30 10.1 23.68 3 16.04 3zm0 23.63h-.01a10.82 10.82 0 0 1-5.5-1.5l-.39-.23-4.58 1.13 1.17-4.46-.25-.41a10.76 10.76 0 0 1-1.68-5.68C4.8 9.17 9.14 4.87 16.04 4.87c6.12 0 11.1 4.98 11.1 11.1 0 6.12-4.98 11.06-11.1 11.06z"
      />
    </svg>
  )
}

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
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`

  if (variant === 'fab') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1ebe5d] transition-all hover:scale-105 ${className}`}
      >
        <WhatsAppMark size={28} />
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
      <WhatsAppMark size={18} />
      {label}
    </a>
  )
}
