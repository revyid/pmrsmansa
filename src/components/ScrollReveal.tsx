'use client'

import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Batch-reveal children on scroll using GSAP ScrollTrigger.
 * Wraps children and animates elements with [data-reveal] attribute.
 */
export function ScrollReveal({
  children,
  className,
  style,
}: {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const mm = gsap.matchMedia()
    
    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { reduceMotion } = context.conditions as any
        if (reduceMotion) return

        const reveals = containerRef.current!.querySelectorAll('[data-reveal]')
        if (reveals.length === 0) return

        ScrollTrigger.batch(reveals, {
          onEnter: (elements) => {
            gsap.to(elements, {
              autoAlpha: 1,
              y: 0,
              x: 0,
              scale: 1,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.1,
              overwrite: true,
            })
          },
          start: 'top 88%',
        })
      }
    )

    return () => mm.revert()
  }, [])

  return (
    <div ref={containerRef} className={className} style={style}>
      {children}
    </div>
  )
}

/**
 * Hero entrance timeline animation
 */
export function useHeroTimeline(containerRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (!containerRef.current) return

    const mm = gsap.matchMedia()

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { reduceMotion } = context.conditions as any
        if (reduceMotion) return

        const el = containerRef.current!
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.from(el.querySelectorAll('[data-hero-tag]'), {
          autoAlpha: 0,
          y: 20,
          duration: 0.6,
        })
        .from(el.querySelectorAll('[data-hero-title]'), {
          autoAlpha: 0,
          y: 40,
          duration: 0.9,
        }, '<0.15')
        .from(el.querySelectorAll('[data-hero-desc]'), {
          autoAlpha: 0,
          y: 30,
          duration: 0.7,
        }, '<0.2')
        .from(el.querySelectorAll('[data-hero-actions]'), {
          autoAlpha: 0,
          y: 20,
          duration: 0.6,
        }, '<0.15')
        .from(el.querySelectorAll('[data-hero-stat]'), {
          autoAlpha: 0,
          y: 20,
          scale: 0.9,
          duration: 0.5,
          stagger: 0.08,
        }, '<0.1')
      }
    )

    return () => mm.revert()
  }, [containerRef])
}
