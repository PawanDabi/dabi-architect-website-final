import { useEffect, useState } from 'react'
import SectionDivider from '../components/SectionDivider'
import useSectionDividers from '../hooks/useSectionDividers'
import useImageFade from '../hooks/useImageFade'

const IMAGE_SETS = [
  ['/images/about/about-us-modern-home.webp', '/images/about/our-philosophy-interior.webp', '/images/about/our-style-architecture.webp'],
  ['/images/about/our-philosophy-interior.webp', '/images/about/our-style-architecture.webp', '/images/about/about-hero-section.webp'],
  ['/images/about/our-style-architecture.webp', '/images/about/about-us-modern-home.webp', '/images/about/our-philosophy-interior.webp'],
]

const PRINCIPLES = [
  { icon: 'landscape', title: 'Contextual Integrity', desc: 'Every building begins with its site, not a style.', dir: 'left', delay: '0s' },
  { icon: 'layers', title: 'Material Truth', desc: 'Honest materials, expressed without disguise.', dir: 'top', delay: '0.1s' },
  { icon: 'open_with', title: 'Spatial Clarity', desc: 'Rooms that breathe, circulate, and resolve.', dir: 'right', delay: '0.2s' },
  { icon: 'handshake', title: 'Client Partnership', desc: 'Deep listening before any line is drawn.', dir: 'left', delay: '0.3s' },
  { icon: 'architecture', title: 'Craft and Precision', desc: 'Details that reward close attention.', dir: 'top', delay: '0.4s' },
  { icon: 'hourglass_empty', title: 'Lasting Restraint', desc: 'Architecture that ages with dignity, not trend.', dir: 'right', delay: '0.5s' },
]

const TEAM = [
  { name: 'Craig Harrison', role: 'Principal Architect', img: 'craig-harrison-portrait.webp' },
  { name: 'Clara Osei', role: 'Associate, Residential', img: 'clara-osei-portrait.webp' },
  { name: 'James Whitmore', role: 'Associate, Commercial', img: 'james-whitmore-portrait.webp' },
  { name: 'Priya Mehta', role: 'Senior Architect', img: 'priya-mehta-portrait.webp' },
  { name: 'Tom Llewellyn', role: 'Architect', img: 'tom-llewellyn-portrait.webp' },
  { name: 'Sophie Chen', role: 'Interior Designer', img: 'sophie-chen-portrait.webp' },
  { name: 'Daniel Brooks', role: 'Project Manager', img: 'daniel-brooks-portrait.webp' },
  { name: 'Emma Hartley', role: 'Studio Coordinator', img: 'emma-hartley-portrait.webp' },
]

export default function About() {
  useSectionDividers()
  useImageFade()

  // Anim observer: .anim-up, .anim-left, .anim-right, .anim-scale
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view')
          else entry.target.classList.remove('in-view')
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.anim-up, .anim-left, .anim-right, .anim-scale').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Principle directional animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('p-visible')
          else entry.target.classList.remove('p-visible')
        })
      },
      { threshold: 0.2 }
    )
    document.querySelectorAll('.abt-principle[data-dir]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Track U-curve visibility
  useEffect(() => {
    const track = document.querySelector('.abt-principles__track')
    if (!track) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) track.classList.add('track-visible')
          else track.classList.remove('track-visible')
        })
      },
      { threshold: 0.15 }
    )
    observer.observe(track)
    return () => observer.disconnect()
  }, [])

  // Image cycling for stacking cards — same approach as ProjectDetail slideshow
  const [cardSlides, setCardSlides] = useState([0, 0, 0])

  useEffect(() => {
    const intervals = IMAGE_SETS.map((imgSet, cardIndex) => {
      return setInterval(() => {
        setCardSlides((prev) => {
          const next = [...prev]
          next[cardIndex] = (next[cardIndex] + 1) % imgSet.length
          return next
        })
      }, 3000)
    })
    return () => intervals.forEach((id) => clearInterval(id))
  }, [])

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="abt-hero">
        <div className="abt-hero__bg">
          <img src="/images/about/about-hero-section.webp" alt="Architecture studio" loading="eager" />
        </div>
        <div className="abt-hero__overlay"></div>
        <div className="abt-hero__content">
          <span className="abt-hero__label anim-up">The Practice</span>
          <h1 className="abt-hero__title anim-up stagger-1">The Story<br />Behind The Studio.</h1>
          <p className="abt-hero__sub anim-up stagger-2">
            A London-based studio with a commitment to architecture that is quietly resolved — buildings that listen before they speak, that earn their place in the landscape.
          </p>
        </div>
      </section>

      {/* ─── STICKY STACKING CARDS ─── */}
      <section className="abt-stack" style={{ position: 'relative' }}>
        <SectionDivider />

        {[
          { title: 'About Us', desc: 'Since our founding in 2009, we have distinguished ourselves as a discerning, award-winning architecture practice known for creating spaces with everything you need and nothing more — clarity, restraint, and conviction in every detail.' },
          { title: 'Our Philosophy', desc: 'We believe our surroundings deeply impact well-being and aim to redefine \u201chome\u201d through introspection. We encourage conscious choices, ensuring every element reflects your values. Architecture built on positive principles and good values.' },
          { title: 'Our Style', desc: 'The ethos of our style is rooted in bringing to the forefront the extraordinary beauty of the built environment \u2014 introducing neutral palettes, natural materials, and honest craftsmanship that ground and inspire us as individuals.' },
        ].map((card, cardIdx) => (
          <div key={card.title} className="abt-stack__card">
            <div className="abt-stack__inner">
              <div className="abt-stack__text">
                <h2 className="abt-stack__title">{card.title}</h2>
                <p className="abt-stack__desc">{card.desc}</p>
              </div>
              <div className="abt-stack__img">
                {IMAGE_SETS[cardIdx].map((src, imgIdx) => (
                  <img
                    key={imgIdx}
                    src={src}
                    alt={`${card.title} — ${imgIdx + 1}`}
                    loading="lazy"
                    className={imgIdx === cardSlides[cardIdx] ? 'slide-active' : ''}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ─── DESIGN PRINCIPLES ─── */}
      <section className="abt-principles" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="abt-principles__header">
          <span className="abt-principles__label anim-up">What Guides Us</span>
          <h2 className="abt-principles__heading anim-up stagger-1">Core Values and Design Principles</h2>
        </div>
        <div className="abt-principles__track">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="abt-principle" data-dir={p.dir} style={{ transitionDelay: p.delay }}>
              <div className="abt-principle__icon">
                <span className="material-symbols-outlined">{p.icon}</span>
              </div>
              <h3 className="abt-principle__title">{p.title}</h3>
              <p className="abt-principle__desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── MEET THE FOUNDERS ─── */}
      <section className="abt-founders" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="abt-founders__inner">
          <div className="abt-founders__img anim-left">
            <img src="/images/about/craig-harrison-founder.webp" alt="Craig Harrison — Founder" loading="lazy" />
          </div>
          <div className="abt-founders__textbox">
            <h2 className="abt-founders__title anim-up">Meet the Founders</h2>
            <p className="abt-founders__body anim-up stagger-1">
              We're Craig Harrison and Clara Osei, co-founders of Craig Harrison Architects — an award-winning architecture practice committed to designing spaces that are both breathtaking and effortlessly functional.
            </p>
            <p className="abt-founders__body anim-up stagger-2">
              After hundreds of projects and thousands of conversations, we've developed a proven approach that blends deep listening, material honesty, and spatial clarity — turning buildings into sanctuaries that feel as though they could not have been built anywhere else.
            </p>
            <p className="abt-founders__body anim-up stagger-3">
              Since our founding in 2009, we've had the privilege of working with private clients, cultural institutions, and commercial developers across the United Kingdom and Europe.
            </p>
            <p className="abt-founders__body anim-up stagger-4">
              Our work has been featured in Wallpaper*, Dezeen, the Architectural Review, and the Financial Times Weekend Magazine — and we were shortlisted for the RIBA Stirling Prize in 2021.
            </p>
          </div>
        </div>
      </section>

      {/* ─── THE TEAM ─── */}
      <section className="abt-team" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="abt-team__header">
          <span className="abt-team__label anim-up">The People Behind the Work</span>
          <h2 className="abt-team__heading anim-up stagger-1">Our Team</h2>
        </div>
        <div className="abt-team__grid">
          {TEAM.map((member, i) => (
            <div key={member.name} className={`abt-member anim-up stagger-${i + 1}`}>
              <div className="abt-member__photo">
                <img src={`/images/about/${member.img}`} alt={member.name} loading="lazy" />
              </div>
              <p className="abt-member__name">{member.name}</p>
              <p className="abt-member__role">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
