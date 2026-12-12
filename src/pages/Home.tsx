import { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import SectionDivider from '../components/SectionDivider'
import useScrollReveal from '../hooks/useScrollReveal'
import useHeroReveal from '../hooks/useHeroReveal'
import useSectionDividers from '../hooks/useSectionDividers'
import useImageFade from '../hooks/useImageFade'
import useMobileGrayscale from '../hooks/useMobileGrayscale'
import { usePreloaderDone } from '../lib/preloader'
import type { ProjectFilter, ProjectSummary } from '../types/project'

const PROJECTS: ProjectSummary[] = [
  { id: 'glass-pavilion', title: 'The Glass Pavilion', location: 'Sussex, UK', year: '2023', category: 'residential', image: '/images/index/glass-pavilion.webp' },
  { id: 'harbour-view-residence', title: 'Harbour View Residence', location: 'Cornwall, UK', year: '2021', category: 'residential', image: '/images/index/harbour-view-residence.webp' },
  { id: 'kensington-townhouse', title: 'Kensington Townhouse', location: 'London, UK', year: '2023', category: 'residential', image: '/images/index/kensington-townhouse.webp' },
  { id: 'lakeside-retreat', title: 'The Lakeside Retreat', location: 'Lake District, UK', year: '2022', category: 'residential', image: '/images/index/lakeside-retreat.webp' },
  { id: 'whitfield-mews', title: 'Whitfield Mews', location: 'Notting Hill, UK', year: '2022', category: 'residential', image: '/images/index/whitfield-mews.webp' },
  { id: 'clifftop-house', title: 'Clifftop House', location: 'Dorset, UK', year: '2020', category: 'residential', image: '/images/index/clifftop-house.webp' },
  { id: 'birch-grove-residence', title: 'Birch Grove Residence', location: 'Surrey, UK', year: '2019', category: 'residential', image: '/images/index/birch-grove-residence.webp' },
  { id: 'meridian-house', title: 'Meridian House', location: 'London, UK', year: '2022', category: 'commercial', image: '/images/index/meridian-house.webp' },
  { id: 'atrium-gallery', title: 'The Atrium Gallery', location: 'Edinburgh, UK', year: '2021', category: 'commercial', image: '/images/index/atrium-gallery.webp' },
  { id: 'clerkenwell-studios', title: 'Clerkenwell Studios', location: 'London, UK', year: '2023', category: 'commercial', image: '/images/index/clerkenwell-studios.webp' },
  { id: 'southwark-pavilion', title: 'Southwark Pavilion', location: 'London, UK', year: '2021', category: 'commercial', image: '/images/index/southwark-pavilion.webp' },
  { id: 'wharf-exchange', title: 'The Wharf Exchange', location: 'Bristol, UK', year: '2020', category: 'commercial', image: '/images/index/wharf-exchange.webp' },
  { id: 'mill-conversion', title: 'The Mill Conversion', location: 'Yorkshire, UK', year: '2022', category: 'restoration', image: '/images/index/mill-conversion.webp' },
  { id: 'stonebridge-manor', title: 'Stonebridge Manor', location: 'Cotswolds, UK', year: '2020', category: 'restoration', image: '/images/index/stonebridge-manor.webp' },
  { id: 'aldgate-chapel', title: 'Aldgate Chapel', location: 'London, UK', year: '2021', category: 'restoration', image: '/images/index/aldgate-chapel.webp' },
  { id: 'hebden-hall', title: 'Hebden Hall', location: 'West Yorkshire, UK', year: '2019', category: 'restoration', image: '/images/index/hebden-hall.webp' },
  { id: 'the-granary', title: 'The Granary', location: 'Norfolk, UK', year: '2022', category: 'restoration', image: '/images/index/the-granary.webp' },
  { id: 'garrison-barracks', title: 'Garrison Barracks', location: 'Portsmouth, UK', year: '2020', category: 'restoration', image: '/images/index/garrison-barracks.webp' },
]

const PER_PAGE = 4
const FILTERS: ProjectFilter[] = ['all', 'residential', 'commercial', 'restoration']

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all')
  const [activePage, setActivePage] = useState(1)
  const philoImgsRef = useRef<(HTMLImageElement | null)[]>([])
  const preloaded = usePreloaderDone()

  useScrollReveal()
  useHeroReveal(preloaded)
  useSectionDividers()
  useImageFade()
  useMobileGrayscale()

  // Acclaim observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
          } else {
            entry.target.classList.remove('in-view')
          }
        })
      },
      { threshold: 0.01 }
    )
    document.querySelectorAll('.acclaim-anim').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  // Parallax
  useEffect(() => {
    const imgs = philoImgsRef.current.filter(Boolean)
    if (!imgs.length) return

    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY
          imgs.forEach((img, i) => {
            if (img) {
              const speed = i === 0 ? -0.06 : 0.06
              img.style.transform = `scale(1.12) translateY(${scrolled * speed}px)`
            }
          })
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Philosophy equal height
  useEffect(() => {
    const textA = document.querySelector<HTMLElement>('.philo-cell--text-a')
    const textB = document.querySelector<HTMLElement>('.philo-cell--text-b')
    if (!textA || !textB) return

    const sync = () => {
      textB.style.height = ''
      textB.style.height = textA.offsetHeight + 'px'
    }

    const ready = document.fonts ? document.fonts.ready : Promise.resolve()
    ready.then(sync)
    window.addEventListener('load', sync)
    window.addEventListener('resize', sync, { passive: true })
    return () => {
      window.removeEventListener('load', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  const filtered = PROJECTS.filter(
    (p) => activeFilter === 'all' || p.category === activeFilter
  )
  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const start = (activePage - 1) * PER_PAGE
  const visible = filtered.slice(start, start + PER_PAGE)
  const visibleIds = new Set(visible.map((p) => p.id))

  const handleFilter = useCallback((f: ProjectFilter) => {
    setActiveFilter(f)
    setActivePage(1)
  }, [])

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="hero" id="hero">
        <div className="hero__bg">
          <img
            src="/images/home-bg.webp"
            alt="Dabi Architects Architecture"
            className="hero__image"
            loading="eager"
          />
          <div className="hero__overlay"></div>
        </div>
        <div className="hero__content">
          <h1 className="hero__title">
            <span className="hero__title-line"><span>Architecture</span></span>
            <span className="hero__title-line"><span>With</span></span>
            <span className="hero__title-line"><span>Conviction.</span></span>
          </h1>
          <p className="hero__subtitle reveal">
            Residential &nbsp;&middot;&nbsp; Commercial &nbsp;&middot;&nbsp; Heritage &nbsp;&middot;&nbsp; Interior
          </p>
          <div className="hero__ctas reveal">
            <Link to="/contact" className="hero__btn hero__btn--primary">
              Discuss Your Project
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="8.5" stroke="currentColor" strokeWidth="1" />
                <path d="M6 9h6M9 6l3 3-3 3" stroke="currentColor" strokeWidth="1" />
              </svg>
            </Link>
            <Link to="/projects" className="hero__btn hero__btn--ghost">View Our Work</Link>
          </div>
        </div>
      </section>

      {/* ─── PHILOSOPHY ─── */}
      <section className="philosophy" id="philosophy">
        <SectionDivider />
        <div className="philo-grid">
          <div className="philo-cell philo-cell--text-a">
            <div className="philo-inner">
              <p className="label reveal">Design Philosophy</p>
              <h2 className="philosophy__heading reveal">
                Architecture is the art of shaping space through light, material, and human experience.
              </h2>
              <br /><br />
              <p className="philosophy__body reveal">
                We believe that every structure is a conversation between the built and the natural &mdash; guided by restraint, material honesty, and the quiet dignity of well-crafted form.
              </p>
            </div>
          </div>

          <div className="philo-cell philo-cell--img-a reveal">
            <img
              ref={(el) => { philoImgsRef.current[0] = el }}
              src="/images/index/architectural-space-study.webp"
              alt="Architectural space study"
              loading="lazy"
            />
          </div>

          <div className="philo-cell philo-cell--img-b reveal">
            <img
              ref={(el) => { philoImgsRef.current[1] = el }}
              src="/images/index/built-work-exterior.webp"
              alt="Built work exterior"
              loading="lazy"
            />
          </div>

          <div className="philo-cell philo-cell--text-b">
            <div className="philo-inner">
              <h2 className="philosophy__heading reveal">
                Every detail considered. Every space purposeful.
              </h2>
              <br /><br />
              <p className="philosophy__body--b reveal">
                We have worked across the full spectrum of architectural scale — from a modest extension to a major public building. In each case, the approach is the same: begin with the site, understand the brief deeply, and design with absolute conviction.
              </p>
              <p className="philosophy__body--b reveal">
                Our projects are not statements. They are solutions — each shaped by its particular place, its purpose, and the people who will inhabit it for years to come.
              </p>
              <Link to="/projects" className="philosophy__cta reveal">
                View Our Work
                <svg width="16" height="10" viewBox="0 0 20 10" fill="none">
                  <path d="M1 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROJECTS ─── */}
      <section className="home-projects" id="projects">
        <SectionDivider />
        <div className="home-projects__container">
          <div className="home-projects__header">
            <h2 className="home-projects__title">Work We Are Proud Of</h2>
            <div className="home-projects__filters">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  className={`filter-btn${activeFilter === f ? ' active' : ''}`}
                  data-filter={f}
                  onClick={() => handleFilter(f)}
                  style={activeFilter === f ? { color: '#fff', fontWeight: 700 } : {}}
                >
                  {f === 'all' ? 'All Projects' : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="home-projects__grid" id="worksGrid">
            {PROJECTS.map((project) => {
              const isVisible = visibleIds.has(project.id)

              return (
                <div
                  key={project.id}
                  className="project-card"
                  data-category={project.category}
                  style={{
                    display: isVisible ? '' : 'none',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(12px)',
                    transition: 'opacity 0.3s ease, transform 0.3s ease',
                  }}
                >
                  <Link to={`/project?id=${project.id}`}>
                    <div style={{ borderRadius: '50% 50% 0 0', overflow: 'hidden', aspectRatio: '4/5', marginBottom: '16px', background: '#141414' }}>
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ fontSize: '14px', fontWeight: 300, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff' }}>
                          {project.title}
                        </h3>
                        <p style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>
                          {project.location} &bull; {project.year}
                        </p>
                      </div>
                      <span
                        className="material-symbols-outlined project-card__arrow-icon"
                        style={{ fontSize: '18px', opacity: 0, transition: 'opacity 0.3s', color: '#fff' }}
                      >
                        arrow_outward
                      </span>
                    </div>
                  </Link>
                </div>
              )
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="home-projects__pagination" id="pagination">
              <button
                onClick={() => activePage > 1 && setActivePage(activePage - 1)}
                disabled={activePage === 1}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  fontSize: '13px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase',
                  background: 'transparent', border: 'none',
                  color: activePage === 1 ? '#374151' : '#6b7280',
                  cursor: activePage === 1 ? 'default' : 'none',
                  transition: 'color 0.25s',
                }}
                onMouseEnter={(e) => activePage > 1 && (e.currentTarget.style.color = '#fff')}
                onMouseLeave={(e) => activePage > 1 && (e.currentTarget.style.color = '#6b7280')}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '14px', verticalAlign: 'middle' }}>west</span>
                Prev
              </button>

              <div style={{ display: 'flex', gap: '24px' }}>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    onClick={() => setActivePage(num)}
                    style={{
                      fontSize: '13px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase',
                      background: 'transparent', border: 'none',
                      color: num === activePage ? '#fff' : '#4b5563',
                      borderBottom: num === activePage ? '1px solid #fff' : 'none',
                      paddingBottom: num === activePage ? '2px' : '0',
                      cursor: 'none', transition: 'color 0.25s',
                    }}
                    onMouseEnter={(e) => num !== activePage && (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={(e) => num !== activePage && (e.currentTarget.style.color = '#4b5563')}
                  >
                    {String(num).padStart(2, '0')}
                  </button>
                ))}
              </div>

              <button
                onClick={() => activePage < totalPages && setActivePage(activePage + 1)}
                disabled={activePage === totalPages}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  fontSize: '13px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase',
                  background: 'transparent', border: 'none',
                  color: activePage === totalPages ? '#374151' : '#6b7280',
                  cursor: activePage === totalPages ? 'default' : 'none',
                  transition: 'color 0.25s',
                }}
                onMouseEnter={(e) => activePage < totalPages && (e.currentTarget.style.color = '#fff')}
                onMouseLeave={(e) => activePage < totalPages && (e.currentTarget.style.color = '#6b7280')}
              >
                Next
                <span className="material-symbols-outlined" style={{ fontSize: '14px', verticalAlign: 'middle' }}>east</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── ACCLAIM ─── */}
      <section className="acclaim" id="acclaim" style={{ background: '#0a0a0a', padding: 'clamp(100px, 12vw, 160px) 0', position: 'relative', overflow: 'visible' }}>
        <SectionDivider />
        <div className="container">
          <div className="acclaim__inner">
            <div className="acclaim__logos acclaim-anim">
              <p className="label" style={{ textAlign: 'center', marginBottom: '64px', fontSize: '28px', letterSpacing: '0.3em', fontWeight: 300, color: 'rgba(255,255,255,0.7)' }}>
                Featured Recognition
              </p>
              <div className="logo-grid">
                <div className="logo-item">Wallpaper*</div>
                <div className="logo-item">Dezeen</div>
                <div className="logo-item">Architectural Digest</div>
                <div className="logo-item">RIBA</div>
                <div className="logo-item">The Financial Times</div>
              </div>
            </div>
            <div className="acclaim__quote-wrap acclaim-anim acclaim-anim--delay" style={{ marginTop: 'clamp(80px, 8vw, 120px)', textAlign: 'center' }}>
              <blockquote className="acclaim__quote">
                "A rare studio that understands the luxury of silence. Their work doesn't shout; it resolves the landscape with absolute clarity and material truth."
              </blockquote>
              <cite className="acclaim__author">— The Architectural Review</cite>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="cta" id="contact" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="container">
          <div className="cta__inner">
            <p className="label reveal">Start a Conversation</p>
            <h2 className="cta__heading reveal">
              Ready To Begin<br />A New Project?
            </h2>
            <p className="cta__sub reveal">
              Every great building begins with an honest conversation.<br />Tell us about your vision.
            </p>
            <Link to="/contact" className="cta__btn reveal">Let's Chat</Link>
          </div>
        </div>
      </section>
    </>
  )
}
