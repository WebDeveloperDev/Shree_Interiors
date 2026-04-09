'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronRight, ChevronLeft } from 'lucide-react'

interface HeroContent {
  id: string
  title: string
  description: string | null
  image_url: string
  primary_button_label: string
  primary_button_href: string
  primary_button_new_tab: boolean | null
  secondary_button_label: string
  secondary_button_href: string
  secondary_button_new_tab: boolean | null
  is_active: boolean
}

interface HeroSlide {
  id: string
  title: string
  description: string
  image: string
  primaryButtonLabel: string
  primaryButtonHref: string
  primaryButtonNewTab: boolean
  secondaryButtonLabel: string
  secondaryButtonHref: string
  secondaryButtonNewTab: boolean
}

export default function HeroSection({
  heroSections = [],
}: {
  heroSections?: HeroContent[]
}) {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const slides: HeroSlide[] = heroSections
    .filter((hero) => hero.is_active)
    .map((hero) => ({
      id: hero.id,
      title: hero.title,
      description: hero.description ?? '',
      image: hero.image_url,
      primaryButtonLabel: hero.primary_button_label,
      primaryButtonHref: hero.primary_button_href,
      primaryButtonNewTab: hero.primary_button_new_tab ?? true,
      secondaryButtonLabel: hero.secondary_button_label,
      secondaryButtonHref: hero.secondary_button_href,
      secondaryButtonNewTab: hero.secondary_button_new_tab ?? false,
    }))

  if (slides.length === 0) return null

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return
      setIsAnimating(true)
      setCurrent((index + slides.length) % slides.length)
      setTimeout(() => setIsAnimating(false), 600)
    },
    [isAnimating, slides.length]
  )

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  // Auto-advance every 5s
  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  const slide = slides[current]

  return (
    <section className="relative overflow-hidden bg-foreground min-h-[580px] sm:min-h-[660px] flex items-center">
      {/* Background images — one per slide, faded in/out */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
          style={{
            backgroundImage: `url('${s.image}')`,
            opacity: i === current ? 1 : 0,
          }}
          aria-hidden="true"
        />
      ))}
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-foreground/65" />

      {/* Slide content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-2xl">
          {/* Title */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight text-balance mb-5 transition-all duration-500">
            {slide.title}
          </h1>

          {/* Description */}
          <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8 text-balance transition-all duration-500">
            {slide.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-accent text-foreground hover:bg-accent/90 font-semibold"
            >
              <a
                href={slide.primaryButtonHref}
                target={slide.primaryButtonNewTab ? '_blank' : undefined}
                rel={slide.primaryButtonNewTab ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-2"
              >
                {slide.primaryButtonLabel}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[aliceblue] bg-[aliceblue] text-black hover:bg-transparent hover:text-white"
            >
              <a
                href={slide.secondaryButtonHref}
                target={slide.secondaryButtonNewTab ? '_blank' : undefined}
                rel={slide.secondaryButtonNewTab ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-1"
              >
                {slide.secondaryButtonLabel} <ChevronRight size={16} />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-foreground/40 border border-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-foreground/60 transition-colors"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-foreground/40 border border-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-foreground/60 transition-colors"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? 'w-6 h-2 bg-accent'
                : 'w-2 h-2 bg-primary-foreground/40 hover:bg-primary-foreground/70'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
