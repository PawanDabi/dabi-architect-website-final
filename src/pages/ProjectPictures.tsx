import { useState, useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import SectionDivider from '../components/SectionDivider'
import useSectionDividers from '../hooks/useSectionDividers'
import type { GalleryImage, Project } from '../types/project'

const SECTIONS: { id: string; label: string; images: GalleryImage[] }[] = [
  { id: 'exterior', label: 'Exterior', images: [
    { src: '/images/pictures/exterior/ext-1.webp', caption: 'Front Elevation' },
    { src: '/images/pictures/exterior/ext-2.webp', caption: 'Side Perspective' },
    { src: '/images/pictures/exterior/ext-3.webp', caption: 'Garden Approach' },
    { src: '/images/pictures/exterior/ext-4.webp', caption: 'Evening Elevation' },
  ]},
  { id: 'interior', label: 'Interior', images: [
    { src: '/images/pictures/interior/int-1.webp', caption: 'Living Space' },
    { src: '/images/pictures/interior/int-2.webp', caption: 'Open Plan Kitchen' },
    { src: '/images/pictures/interior/int-3.webp', caption: 'Master Bedroom' },
    { src: '/images/pictures/interior/int-4.webp', caption: 'Bathroom Detail' },
  ]},
  { id: 'plans2d', label: '2D Plans', images: [
    { src: '/images/pictures/plans2d/plan-1.webp', caption: 'Ground Floor Plan' },
    { src: '/images/pictures/plans2d/plan-2.webp', caption: 'First Floor Plan' },
    { src: '/images/pictures/plans2d/plan-3.webp', caption: 'South Elevation' },
    { src: '/images/pictures/plans2d/plan-4.webp', caption: 'Cross Section' },
  ]},
  { id: 'renders3d', label: '3D Renders', images: [
    { src: '/images/pictures/renders3d/render-1.webp', caption: 'Exterior Visualization' },
    { src: '/images/pictures/renders3d/render-2.webp', caption: 'Aerial 3D View' },
    { src: '/images/pictures/renders3d/render-3.webp', caption: 'Interior Render' },
    { src: '/images/pictures/renders3d/render-4.webp', caption: 'Garden Render' },
  ]},
  { id: 'site-landscape', label: 'Site & Landscape', images: [
    { src: '/images/pictures/site-landscape/site-1.webp', caption: 'Aerial Site View' },
    { src: '/images/pictures/site-landscape/site-2.webp', caption: 'Surrounding Landscape' },
    { src: '/images/pictures/site-landscape/site-3.webp', caption: 'Site Context' },
    { src: '/images/pictures/site-landscape/site-4.webp', caption: 'Approach View' },
  ]},
  { id: 'construction', label: 'Construction', images: [
    { src: '/images/pictures/construction/const-1.webp', caption: 'Foundation Stage' },
    { src: '/images/pictures/construction/const-2.webp', caption: 'Steel Frame Erection' },
    { src: '/images/pictures/construction/const-3.webp', caption: 'Envelope Completion' },
    { src: '/images/pictures/construction/const-4.webp', caption: 'Interior Fit-Out' },
  ]},
]

export default function ProjectPictures() {
  const [searchParams] = useSearchParams()
  const projectId = searchParams.get('id') || 'glass-pavilion'
  const [project, setProject] = useState<Project | null>(null)
  const [activeTab, setActiveTab] = useState('exterior')
  const tabsRef = useRef<HTMLDivElement>(null)

  useSectionDividers()

  // Fetch project data for hero
  useEffect(() => {
    fetch('/data/projects.json')
      .then((res) => res.json())
      .then((data: Project[]) => {
        const p = data.find((proj) => proj.id === projectId) || data[0]
        setProject({
          ...p,
          hero: p.hero.startsWith('/') ? p.hero : '/' + p.hero,
        })
      })
  }, [projectId])

  // Hero reveal
  useEffect(() => {
    if (!project) return
    const reveals = document.querySelectorAll('.pp-hero .reveal')
    let delay = 400
    reveals.forEach((el) => {
      setTimeout(() => el.classList.add('visible'), delay)
      delay += 160
    })
  }, [project])

  // Section title reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view')
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.pp-section__title').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [project])

  // Tab sync on scroll
  useEffect(() => {
    const onScroll = () => {
      const tabsH = tabsRef.current?.offsetHeight || 60
      const offset = tabsH + 100
      const sections = document.querySelectorAll('.pp-section')
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect()
        if (rect.top <= offset && rect.bottom > offset) {
          const id = sec.id.replace('sec-', '')
          setActiveTab(id)
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Stacking card shrink effect
  useEffect(() => {
    if (!project) return
    const allStacks = document.querySelectorAll('.pp-stack')
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          allStacks.forEach((stack) => {
            const cards = stack.querySelectorAll<HTMLElement>('.pp-stack__card')
            cards.forEach((card, i) => {
              if (i === cards.length - 1) return
              const nextCard = cards[i + 1]
              const nextRect = nextCard.getBoundingClientRect()
              let overlap = 0
              if (nextRect.top < window.innerHeight && nextRect.top > 0) {
                overlap = 1 - (nextRect.top / window.innerHeight)
              } else if (nextRect.top <= 0) {
                overlap = 1
              }
              card.style.transform = `scale(${1 - overlap * 0.12})`
              card.style.borderRadius = `${overlap * 20}px`
            })
          })
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [project])

  const handleTabClick = (sectionId: string) => {
    setActiveTab(sectionId)
    const section = document.getElementById('sec-' + sectionId)
    if (section) {
      const tabsH = tabsRef.current?.offsetHeight || 60
      const top = section.getBoundingClientRect().top + window.scrollY - tabsH
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  if (!project) return null

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="pp-hero">
        <div className="pp-hero__bg">
          <img src={project.hero} alt={project.title} loading="eager" />
        </div>
        <div className="pp-hero__overlay"></div>
        <div className="pp-hero__content">
          <Link to={`/project?id=${projectId}`} className="pp-hero__back reveal">
            <svg width="16" height="10" viewBox="0 0 20 12" fill="none"><path d="M19 6H1M7 1L1 6l6 5" stroke="currentColor" strokeWidth="1" /></svg>
            Back to Project
          </Link>
          <h1 className="pp-hero__title reveal">{project.title} — Pictures</h1>
          <p className="pp-hero__sub reveal">Explore the visual journey of this project — from exterior views to construction documentation.</p>
        </div>
      </section>

      {/* ─── STICKY TABS ─── */}
      <div className="pp-tabs" ref={tabsRef}>
        {SECTIONS.map((sec) => (
          <button
            key={sec.id}
            className={`pp-tab${activeTab === sec.id ? ' active' : ''}`}
            onClick={() => handleTabClick(sec.id)}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* ─── SECTIONS ─── */}
      {SECTIONS.map((sec) => (
        <section key={sec.id} className="pp-section" id={`sec-${sec.id}`}>
          <SectionDivider />
          <div className="pp-section__header">
            <h2 className="pp-section__title">{sec.label}</h2>
          </div>
          <div className="pp-stack">
            {sec.images.map((img, i) => (
              <div key={i} className="pp-stack__card" style={{ zIndex: i + 1 }}>
                <img src={img.src} alt={img.caption} loading="lazy" />
                <div className="pp-stack__card__caption">{img.caption}</div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
