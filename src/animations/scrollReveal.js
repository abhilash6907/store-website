import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const isMobile = () => window.matchMedia('(max-width: 768px)').matches

const prefersReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const defaultTrigger = {
  start: 'top 88%',
  toggleActions: 'play none none none',
}

const killRevealTriggers = () => {
  ScrollTrigger.getAll().forEach((trigger) => {
    if (trigger.vars?.id?.startsWith('reveal-')) {
      trigger.kill()
    }
  })
}

export const initScrollReveal = () => {
  if (prefersReduced()) return

  killRevealTriggers()

  const mobile = isMobile()

  gsap.utils.toArray('[data-reveal]').forEach((item) => {
    const type = item.getAttribute('data-reveal')
    const delay = Number(item.getAttribute('data-reveal-delay') || 0)
    const scrollTrigger = {
      ...defaultTrigger,
      trigger: item,
      id: `reveal-${type || 'fade'}-${item.dataset.revealId || Math.random()}`,
    }

    gsap.set(item, { willChange: 'transform, opacity, filter' })

    if (type === 'zoom') {
      gsap.fromTo(
        item,
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          delay,
          ease: 'power3.out',
          scrollTrigger,
        },
      )
      return
    }

    if (type === 'mask') {
      gsap.fromTo(
        item,
        { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
        {
          clipPath: 'inset(0 0 0% 0)',
          opacity: 1,
          duration: 1.3,
          delay,
          ease: 'power4.out',
          scrollTrigger,
        },
      )
      return
    }

    if (type === 'blur') {
      gsap.fromTo(
        item,
        { opacity: 0, filter: 'blur(12px)', y: 24 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 1.1,
          delay,
          ease: 'power3.out',
          scrollTrigger,
        },
      )
      return
    }

    if (type === 'left') {
      gsap.fromTo(
        item,
        { opacity: 0, x: mobile ? -24 : -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1.1,
          delay,
          ease: 'power3.out',
          scrollTrigger,
        },
      )
      return
    }

    if (type === 'right') {
      gsap.fromTo(
        item,
        { opacity: 0, x: mobile ? 24 : 60 },
        {
          opacity: 1,
          x: 0,
          duration: 1.1,
          delay,
          ease: 'power3.out',
          scrollTrigger,
        },
      )
      return
    }

    if (type === 'text') {
      const lines = item.querySelectorAll('.reveal-line')
      const targets = lines.length ? lines : [item]
      gsap.fromTo(
        targets,
        { opacity: 0, y: '110%', rotateX: -12 },
        {
          opacity: 1,
          y: '0%',
          rotateX: 0,
          duration: 1,
          delay,
          ease: 'power4.out',
          stagger: 0.08,
          scrollTrigger,
        },
      )
      return
    }

    gsap.fromTo(
      item,
      { opacity: 0, y: mobile ? 20 : 36 },
      {
        opacity: 1,
        y: 0,
        duration: 1.1,
        delay,
        ease: 'power3.out',
        scrollTrigger,
      },
    )
  })

  gsap.utils.toArray('[data-stagger]').forEach((group) => {
    const items = group.querySelectorAll('.stagger-item')
    if (!items.length) return

    gsap.set(items, { willChange: 'transform, opacity' })
    gsap.fromTo(
      items,
      { opacity: 0, y: mobile ? 16 : 28, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.95,
        ease: 'power3.out',
        stagger: mobile ? 0.08 : 0.12,
        scrollTrigger: {
          ...defaultTrigger,
          trigger: group,
          id: `reveal-stagger-${group.dataset.staggerId || Math.random()}`,
        },
      },
    )
  })

  gsap.utils.toArray('[data-parallax]').forEach((item) => {
    const speed = Number(item.getAttribute('data-parallax') || 0.3)
    const adjustedSpeed = mobile ? speed * 0.4 : speed

    gsap.to(item, {
      y: () => adjustedSpeed * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: item,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        id: `reveal-parallax-${Math.random()}`,
      },
    })
  })

  gsap.utils.toArray('[data-section]').forEach((section) => {
    gsap.fromTo(
      section,
      { opacity: 0.85, y: mobile ? 12 : 24 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 92%',
          toggleActions: 'play none none none',
          id: `reveal-section-${section.id || Math.random()}`,
        },
      },
    )
  })

  ScrollTrigger.refresh()
}

export const initHeroAnimations = (sectionRef, { ready = true } = {}) => {
  if (prefersReduced() || !sectionRef?.current || !ready) return () => {}

  const mobile = isMobile()

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    tl.from('.hero-line', {
      opacity: 0,
      y: 40,
      duration: 1.2,
      stagger: 0.14,
    })
      .from(
        '.hero-cta',
        {
          opacity: 0,
          y: 20,
          scale: 0.96,
          duration: 0.9,
          stagger: 0.1,
        },
        '-=0.5',
      )
      .from(
        '.hero-scroll-hint',
        { opacity: 0, y: 10, duration: 0.8 },
        '-=0.4',
      )

    const bg = sectionRef.current.querySelector('.hero-bg')
    if (bg) {
      gsap.to(bg, {
        scale: 1.18,
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      if (!mobile) {
        gsap.to(bg, {
          filter: 'blur(4px)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }

    const content = sectionRef.current.querySelector('.hero-content')
    if (content) {
      gsap.to(content, {
        y: -40,
        opacity: 0.6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }

    gsap.utils.toArray('.hero-float').forEach((tile, index) => {
      gsap.to(tile, {
        y: index % 2 === 0 ? -18 : 14,
        duration: 3 + index * 0.6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    })
  }, sectionRef)

  return () => ctx.revert()
}
