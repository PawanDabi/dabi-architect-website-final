import { useState, useEffect, useCallback, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import SectionDivider from '../components/SectionDivider'
import { PROJECTS, pictureSections } from '../data/projects'

export default function ProjectDetail() {
  const [searchParams] = useSearchParams()
  const projectId = searchParams.get('id')

  // an unknown or missing id shows the first project
  const idx = Math.max(PROJECTS.findIndex((p) => p.id === projectId), 0)
  const project = PROJECTS[idx]

  const [currentSlide, setCurrentSlide] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  // kept after closing, so the content does not change while it fades out
  const [modalView, setModalView] = useState<'details' | 'materials'>('details')
  const modalRef = useRef<HTMLDivElement>(null)
  const [specFlipped, setSpecFlipped] = useState(false)

  // Section dividers — re-run when the project changes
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

  // Slideshow
  useEffect(() => {
    if (!project) return
    const slideImages = [project.thumbnail, ...project.gallery.map((g) => g.src)]
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length)
    }, 3000)
    return () => clearInterval(interval)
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

  const openModal = useCallback((view: 'details' | 'materials') => {
    setModalView(view)
    setModalOpen(true)
    modalRef.current?.scrollTo(0, 0)
    document.body.style.overflow = 'hidden'
  }, [])

  if (!project) return null

  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length]

  const slideImages = [project.thumbnail, ...project.gallery.map((g) => g.src)]
  // projects have different numbers of pictures
  const slide = currentSlide % slideImages.length
  const hasPictures = pictureSections(project.id).length > 0
  const specs = Object.entries(project.technicalSpecs)

  const modalSpecs = [
    { label: 'Project', value: project.title },
    { label: 'Location', value: project.location },
    { label: 'Year', value: project.year },
    { label: 'Client', value: project.client },
    { label: 'Area', value: project.area },
    { label: 'Services', value: project.services },
    { label: 'Status', value: project.status },
    { label: 'Building Type', value: project.category.charAt(0).toUpperCase() + project.category.slice(1) + ' Architecture' },
    { label: 'Plot Size', value: project.plotSize },
    { label: 'Floors', value: project.floors },
    { label: 'Duration', value: project.technicalSpecs.Completion || 'Available on request' },
    { label: 'Budget Range', value: project.budgetRange },
    { label: 'Team Size', value: project.teamSize },
    { label: 'Structure', value: project.technicalSpecs.Structure || 'Available on request' },
    { label: 'Energy Rating', value: project.technicalSpecs.Sustainability || 'Available on request' },
    { label: 'Key Features', value: project.materials.slice(0, 3).join(', ') },
  ].filter((spec) => spec.value) // leave out what the project has not given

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
            {project.approach && <p className="proj-detail-intro__body reveal">{project.approach}</p>}
            <div className="proj-detail-intro__buttons reveal">
              <button className="proj-detail-btn" onClick={() => openModal('details')}>
                <span className="material-symbols-outlined">info</span>
                Project Details
              </button>
              {hasPictures && (
                <Link className="proj-detail-btn" to={`/project-pictures?id=${project.id}`}>
                  <span className="material-symbols-outlined">photo_library</span>
                  Project Pictures
                </Link>
              )}
              {project.materials.length > 0 && (
                <button className="proj-detail-btn" onClick={() => openModal('materials')}>
                  <span className="material-symbols-outlined">layers</span>
                  Materials Used
                </button>
              )}
            </div>
          </div>
          <div className="proj-detail-intro__img">
            {slideImages.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${project.title} — ${i + 1}`}
                loading="lazy"
                className={i === slide ? 'slide-active' : ''}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── SPECIFICATIONS CARD ─── */}
      {specs.length > 0 && (
        <section className="project-flipcards" style={{ position: 'relative' }}>
          <SectionDivider />
          <div className="container">
            <div className="project-flipcards__grid">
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
                      {specs.map(([key, val]) => (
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
      )}

      {/* ─── PROJECT NAV ─── */}
      <section style={{ padding: 'clamp(40px,4vw,60px) 0', background: '#0a0a0a', position: 'relative' }}>
        <div className="container">
          <nav className="project-nav reveal" aria-label="Project navigation">
            {PROJECTS.length > 1 && (
              <Link to={`/project?id=${prevProject.id}`} className="project-nav__link">
                <svg width="20" height="12" viewBox="0 0 20 12" fill="none"><path d="M19 6H1M7 1L1 6l6 5" stroke="currentColor" strokeWidth="1" /></svg>
                <span>{prevProject.title}</span>
              </Link>
            )}
            <Link to="/projects" style={{ fontSize: '13px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--grey-500)' }}>All Projects</Link>
            {PROJECTS.length > 1 && (
              <Link to={`/project?id=${nextProject.id}`} className="project-nav__link">
                <span>{nextProject.title}</span>
                <svg width="20" height="12" viewBox="0 0 20 12" fill="none"><path d="M1 6h18M13 1l6 5-6 5" stroke="currentColor" strokeWidth="1" /></svg>
              </Link>
            )}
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

      {/* ─── DETAILS / MATERIALS POP-UP ─── */}
      <div className={`modal-overlay${modalOpen ? ' open' : ''}`} onClick={(e) => e.target === e.currentTarget && closeModal()}>
        <div className="modal" ref={modalRef}>
          <button className="modal__close" onClick={closeModal}>
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>close</span>
          </button>
          <h2 className="modal__title">{modalView === 'details' ? project.title : 'Materials Used'}</h2>
          <div className="modal__specs">
            {modalView === 'details'
              ? modalSpecs.map((s) => (
                  <div key={s.label} className="modal__spec-box">
                    <p className="modal__spec-label">{s.label}</p>
                    <p className="modal__spec-value">{s.value}</p>
                  </div>
                ))
              : project.materials.map((material) => (
                  <div key={material} className="modal__spec-box">
                    <p className="modal__spec-label">{material}</p>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </>
  )
}
