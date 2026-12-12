import { useState, useEffect, useCallback } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import SectionDivider from '../components/SectionDivider'
import useImageFade from '../hooks/useImageFade'
import type { Project } from '../types/project'

export default function ProjectDetail() {
  const [searchParams] = useSearchParams()
  const projectId = searchParams.get('id')

  const [projects, setProjects] = useState<Project[]>([])
  const [project, setProject] = useState<Project | null>(null)
  const [idx, setIdx] = useState(0)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [matFlipped, setMatFlipped] = useState(false)
  const [specFlipped, setSpecFlipped] = useState(false)

  useImageFade()

  // Section dividers — re-run when project loads
  useEffect(() => {
    if (!project) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view')
          else entry.target.classList.remove('in-view')
        })
      },
      { threshold: 0.3 }
    )
    document.querySelectorAll('.sec-divider').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [project])

  // Scroll reveal — re-run when project changes
  useEffect(() => {
    if (!project) return
    const items = document.querySelectorAll<HTMLElement>('.reveal:not(.visible)')
    if (!items.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    const grouped: Record<string, HTMLElement[]> = {}
    items.forEach((el) => {
      const parent = el.closest('section') || document.body
      const key = parent.id || parent.className || Math.random()
      if (!grouped[key]) grouped[key] = []
      grouped[key].push(el)
    })
    Object.values(grouped).forEach((group) => {
      group.forEach((el, i) => {
        el.style.transitionDelay = `${i * 0.07}s`
        observer.observe(el)
      })
    })

    return () => observer.disconnect()
  }, [project])

  // Fetch projects.json
  useEffect(() => {
    fetch('/data/projects.json')
      .then((res) => res.json())
      .then((data: Project[]) => {
        // Prefix image paths with / if needed
        const fixed = data.map((p) => ({
          ...p,
          hero: p.hero.startsWith('/') ? p.hero : '/' + p.hero,
          thumbnail: p.thumbnail.startsWith('/') ? p.thumbnail : '/' + p.thumbnail,
          gallery: p.gallery.map((g) => ({
            ...g,
            src: g.src.startsWith('/') ? g.src : '/' + g.src,
          })),
        }))
        setProjects(fixed)
        const i = fixed.findIndex((p) => p.id === projectId)
        const finalIdx = i === -1 ? 0 : i
        setIdx(finalIdx)
        setProject(fixed[finalIdx])
      })
  }, [projectId])

  // Slideshow
  useEffect(() => {
    if (!project) return
    const slideImages = [project.thumbnail, ...project.gallery.map((g) => g.src)]
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [project])

  // Gallery stacking shrink effect
  useEffect(() => {
    if (!project) return
    const stackCards = document.querySelectorAll<HTMLElement>('.gallery-stack-card')
    if (stackCards.length <= 1) return

    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          stackCards.forEach((card, i) => {
            if (i === stackCards.length - 1) return
            const nextCard = stackCards[i + 1]
            const nextRect = nextCard.getBoundingClientRect()
            let overlap = 0
            if (nextRect.top < window.innerHeight && nextRect.top > 0) {
              overlap = 1 - (nextRect.top / window.innerHeight)
            } else if (nextRect.top <= 0) {
              overlap = 1
            }
            const scale = 1 - (overlap * 0.12)
            const radius = overlap * 20
            card.style.transform = `scale(${scale})`
            card.style.borderRadius = `${radius}px`
          })
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [project])

  // Hero reveal
  useEffect(() => {
    if (!project) return
    const reveals = document.querySelectorAll('.proj-detail-hero .reveal')
    let delay = 400
    reveals.forEach((el) => {
      setTimeout(() => el.classList.add('visible'), delay)
      delay += 160
    })
  }, [project])

  const closeModal = useCallback(() => {
    setModalOpen(false)
    document.body.style.overflow = ''
  }, [])

  // Modal escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [closeModal])

  const openModal = useCallback(() => {
    setModalOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  if (!project) return null

  const prevIdx = (idx - 1 + projects.length) % projects.length
  const nextIdx = (idx + 1) % projects.length
  const prevProject = projects[prevIdx]
  const nextProject = projects[nextIdx]

  const slideImages = [project.thumbnail, ...project.gallery.map((g) => g.src)]

  const modalSpecs = [
    { label: 'Project', value: project.title },
    { label: 'Location', value: project.location },
    { label: 'Year', value: project.year },
    { label: 'Client', value: project.client },
    { label: 'Area', value: project.area },
    { label: 'Services', value: project.services },
    { label: 'Status', value: project.status },
    { label: 'Building Type', value: project.category.charAt(0).toUpperCase() + project.category.slice(1) + ' Architecture' },
    { label: 'Plot Size', value: 'Available on request' },
    { label: 'Floors', value: '2 storeys' },
    { label: 'Duration', value: project.technicalSpecs.Completion || 'Available on request' },
    { label: 'Budget Range', value: 'Available on request' },
    { label: 'Team Size', value: '4–6 specialists' },
    { label: 'Structure', value: project.technicalSpecs.Structure || 'Available on request' },
    { label: 'Energy Rating', value: project.technicalSpecs.Sustainability || 'Available on request' },
    { label: 'Key Features', value: project.materials.slice(0, 3).join(', ') },
  ]

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="proj-detail-hero">
        <div className="proj-detail-hero__bg">
          <img src={project.hero} alt={project.title} loading="eager" />
        </div>
        <div className="proj-detail-hero__overlay"></div>
        <div className="proj-detail-hero__content">
          <h1 className="proj-detail-hero__title reveal">{project.title}</h1>
          <p className="proj-detail-hero__sub reveal">{project.description}</p>
        </div>
      </section>

      {/* ─── INTRO + SLIDESHOW ─── */}
      <section className="proj-detail-intro" style={{ position: 'relative', marginTop: 'clamp(80px, 10vw, 140px)' }}>
        <SectionDivider />
        <div className="proj-detail-intro__inner">
          <div className="proj-detail-intro__text">
            <h2 className="proj-detail-intro__heading reveal">What We Did</h2>
            <p className="proj-detail-intro__body reveal">{project.whatWeDid}</p>
            <p className="proj-detail-intro__body reveal">
              Our approach combined deep site analysis with close client collaboration, ensuring every decision — from structural strategy to material selection — was guided by the project's unique context. The result is a space that feels both inevitable and quietly remarkable.
            </p>
            <div className="proj-detail-intro__buttons reveal">
              <button className="proj-detail-btn" onClick={openModal}>
                <span className="material-symbols-outlined">info</span>
                Project Details
              </button>
              <Link className="proj-detail-btn" to={`/project-pictures?id=${project.id}`}>
                <span className="material-symbols-outlined">photo_library</span>
                Project Pictures
              </Link>
            </div>
          </div>
          <div className="proj-detail-intro__img">
            {slideImages.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${project.title} — ${i + 1}`}
                loading="lazy"
                className={i === currentSlide ? 'slide-active' : ''}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── GALLERY (stacking cards) ─── */}
      <section className="project-gallery-stack" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="project-gallery-stack__header">
          <h2 className="project-gallery-stack__heading reveal">Project Gallery</h2>
        </div>
        <div className="project-gallery-stack__cards">
          {project.gallery.map((img, i) => (
            <div key={i} className="gallery-stack-card" style={{ zIndex: i + 1 }}>
              <img src={img.src} alt={img.caption} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* ─── FLIP CARDS ─── */}
      <section className="project-flipcards" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="container">
          <div className="project-flipcards__grid">
            {/* Materials */}
            <div className={`flip-card${matFlipped ? ' flipped' : ''}`}>
              <div className="flip-card__inner">
                <div className="flip-card__front">
                  <h3 className="flip-card__title">Materials Used</h3>
                  <p className="flip-card__desc">Every material is chosen with intention — for its texture, its honesty, and the way it ages. We believe the palette of a building should feel as inevitable as the landscape around it.</p>
                  <button className="flip-card__btn" onClick={() => setMatFlipped(true)}>
                    <span className="material-symbols-outlined">flip</span>
                    View Materials
                  </button>
                </div>
                <div className="flip-card__back">
                  <p className="flip-card__back-title">Materials Used</p>
                  <ul className="flip-card__back-list">
                    {project.materials.map((m) => <li key={m}>{m}</li>)}
                  </ul>
                  <button className="flip-card__back-btn" onClick={() => setMatFlipped(false)}>
                    <span className="material-symbols-outlined">undo</span>
                    Flip Back
                  </button>
                </div>
              </div>
            </div>

            {/* Specs */}
            <div className={`flip-card${specFlipped ? ' flipped' : ''}`}>
              <div className="flip-card__inner">
                <div className="flip-card__front">
                  <h3 className="flip-card__title">Technical Specifications</h3>
                  <p className="flip-card__desc">Behind every considered surface lies rigorous engineering. Structure, insulation, glazing, and sustainability are not afterthoughts — they are the foundation of lasting architecture.</p>
                  <button className="flip-card__btn" onClick={() => setSpecFlipped(true)}>
                    <span className="material-symbols-outlined">flip</span>
                    View Specs
                  </button>
                </div>
                <div className="flip-card__back">
                  <p className="flip-card__back-title">Technical Specifications</p>
                  <div className="flip-card__spec-list">
                    {Object.entries(project.technicalSpecs).map(([key, val]) => (
                      <div key={key} className="flip-card__spec-row">
                        <p className="flip-card__spec-label">{key}</p>
                        <p className="flip-card__spec-value">{val}</p>
                      </div>
                    ))}
                  </div>
                  <button className="flip-card__back-btn" onClick={() => setSpecFlipped(false)}>
                    <span className="material-symbols-outlined">undo</span>
                    Flip Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROJECT NAV ─── */}
      <section style={{ padding: 'clamp(40px,4vw,60px) 0', background: '#0a0a0a', position: 'relative' }}>
        <div className="container">
          <nav className="project-nav reveal" aria-label="Project navigation">
            <Link to={`/project?id=${prevProject.id}`} className="project-nav__link">
              <svg width="20" height="12" viewBox="0 0 20 12" fill="none"><path d="M19 6H1M7 1L1 6l6 5" stroke="currentColor" strokeWidth="1" /></svg>
              <span>{prevProject.title}</span>
            </Link>
            <Link to="/projects" style={{ fontSize: '13px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--grey-500)' }}>All Projects</Link>
            <Link to={`/project?id=${nextProject.id}`} className="project-nav__link">
              <span>{nextProject.title}</span>
              <svg width="20" height="12" viewBox="0 0 20 12" fill="none"><path d="M1 6h18M13 1l6 5-6 5" stroke="currentColor" strokeWidth="1" /></svg>
            </Link>
          </nav>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="cta" style={{ padding: 'clamp(80px,10vw,140px) 0', background: '#0a0a0a', position: 'relative' }}>
        <SectionDivider />
        <div className="container">
          <div className="cta__inner">
            <p className="label reveal">Start a Conversation</p>
            <h2 className="cta__heading reveal">Ready To Begin<br />A New Project?</h2>
            <p className="cta__sub reveal">Every great building begins with an honest conversation.<br />Tell us about your vision.</p>
            <Link to="/contact" className="cta__btn reveal">Let's Chat</Link>
          </div>
        </div>
      </section>

      {/* ─── DETAILS MODAL ─── */}
      <div className={`modal-overlay${modalOpen ? ' open' : ''}`} onClick={(e) => e.target === e.currentTarget && closeModal()}>
        <div className="modal">
          <button className="modal__close" onClick={closeModal}>
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>close</span>
          </button>
          <h2 className="modal__title">{project.title}</h2>
          <div className="modal__specs">
            {modalSpecs.map((s) => (
              <div key={s.label} className="modal__spec-box">
                <p className="modal__spec-label">{s.label}</p>
                <p className="modal__spec-value">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
