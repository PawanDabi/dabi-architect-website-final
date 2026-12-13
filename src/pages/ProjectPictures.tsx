import { useState, useEffect, useRef, type SyntheticEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import SectionDivider from '../components/SectionDivider'
import useSectionDividers from '../hooks/useSectionDividers'
import { PROJECTS, pictureSections } from '../data/projects'

/** Marks upright and very wide pictures, which the styles lay out differently */
const markShape = ({ currentTarget: img }: SyntheticEvent<HTMLImageElement>) => {
  img.toggleAttribute('data-portrait', img.naturalHeight > img.naturalWidth)
  img.toggleAttribute('data-wide', img.naturalWidth >= 2 * img.naturalHeight)
}

export default function ProjectPictures() {
  const [searchParams] = useSearchParams()
  // an unknown or missing id shows the first project
  const project = PROJECTS.find((p) => p.id === searchParams.get('id')) ?? PROJECTS[0]
  const sections = pictureSections(project.id)
  const [activeTab, setActiveTab] = useState('exterior')
  // the first tab stands in when the project has no photos for the chosen one
  const currentTab = sections.some((s) => s.id === activeTab) ? activeTab : sections[0]?.id
  const tabsRef = useRef<HTMLDivElement>(null)

  useSectionDividers()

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

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="pp-hero">
        <div className="pp-hero__bg">
          <img src={project.hero} alt={project.title} loading="eager" />
        </div>
        <div className="pp-hero__overlay"></div>
        <div className="pp-hero__content">
          <Link to={`/project?id=${project.id}`} className="pp-hero__back reveal">
            <svg width="16" height="10" viewBox="0 0 20 12" fill="none"><path d="M19 6H1M7 1L1 6l6 5" stroke="currentColor" strokeWidth="1" /></svg>
            Back to Project
          </Link>
          <h1 className="pp-hero__title reveal">{project.title} — Pictures</h1>
          <p className="pp-hero__sub reveal">Explore the visual journey of this project — from exterior views to construction documentation.</p>
        </div>
      </section>

      {/* ─── STICKY TABS ─── */}
      <div className="pp-tabs" ref={tabsRef}>
        {sections.map((sec) => (
          <button
            key={sec.id}
            className={`pp-tab${currentTab === sec.id ? ' active' : ''}`}
            onClick={() => handleTabClick(sec.id)}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* ─── SECTIONS ─── */}
      {sections.map((sec) => (
        <section key={sec.id} className="pp-section" id={`sec-${sec.id}`}>
          <SectionDivider />
          <div className="pp-section__header">
            <h2 className="pp-section__title">{sec.label}</h2>
          </div>
          {sec.drawings ? (
            <div className="pp-plans">
              {sec.images.map((img, i) => (
                <figure key={i} className="pp-plan">
                  <a href={img.src} target="_blank" rel="noreferrer" title="Open full size">
                    <img src={img.src} alt={img.caption || project.title} loading="lazy" onLoad={markShape} />
                  </a>
                  {img.caption && <figcaption>{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          ) : (
            <div className={`pp-stack${sec.id === 'renders' ? ' pp-stack--whole' : ''}`}>
              {sec.images.map((img, i) => (
                <div key={i} className="pp-stack__card" style={{ zIndex: i + 1 }}>
                  <img src={img.src} alt={img.caption || project.title} loading="lazy" onLoad={markShape} />
                  {img.caption && <div className="pp-stack__card__caption">{img.caption}</div>}
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
    </>
  )
}
