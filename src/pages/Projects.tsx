import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import SectionDivider from '../components/SectionDivider'
import useScrollReveal from '../hooks/useScrollReveal'
import useSectionDividers from '../hooks/useSectionDividers'
import useImageFade from '../hooks/useImageFade'
import useMobileGrayscale from '../hooks/useMobileGrayscale'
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

const STATS = [
  { target: 120, suffix: '+', label: 'Projects Delivered' },
  { target: 15, suffix: '+', label: 'Years of Practice' },
  { target: 6, suffix: '', label: 'Countries' },
  { target: 14, suffix: '', label: 'Awards & Shortlists' },
]

const PROCESS_STEPS = [
  { icon: 'forum', title: 'Consultation', desc: 'Understanding your vision, site, and aspirations.', dir: 'left', delay: '0s' },
  { icon: 'draw', title: 'Design Process', desc: 'From concept sketches to detailed architectural drawings.', dir: 'top', delay: '0.15s' },
  { icon: 'construction', title: 'Construction', desc: 'On-site execution with precision and quality control.', dir: 'right', delay: '0.3s' },
  { icon: 'calculate', title: 'Cost Estimation', desc: 'Transparent budgeting aligned with your expectations.', dir: 'right', delay: '0.45s' },
  { icon: 'texture', title: 'Material Selection', desc: 'Curated palettes sourced from trusted suppliers.', dir: 'top', delay: '0.6s' },
  { icon: 'verified', title: 'Project Completion', desc: 'Final walkthrough, inspection, and handover.', dir: 'left', delay: '0.75s' },
]

const TESTIMONIALS = [
  { quote: '"The Dabi Architects team transformed our brief into something far beyond what we imagined. The attention to light, material, and proportion is extraordinary."', name: 'James & Eleanor Whitmore', project: 'The Glass Pavilion, Sussex' },
  { quote: '"From the first conversation to the final handover, the process was seamless. They listen before they draw — and it shows in every detail."', name: 'Dr. Aisha Patel', project: 'Harbour View Residence, Cornwall' },
  { quote: '"The restoration of Stonebridge Manor was a masterclass in restraint. They honoured what was there and quietly elevated everything else."', name: 'The Stonebridge Trust', project: 'Stonebridge Manor, Cotswolds' },
  { quote: '"They don\'t just design buildings — they design the feeling of being inside one. Our home feels like it has always been here."', name: 'Sarah & David Chen', project: 'Lakeside Retreat, Lake District' },
  { quote: '"Working with Dabi Architects was a lesson in patience and precision. They refused to rush, and the result speaks for itself — every corner is considered."', name: 'Richard Aldridge', project: 'Kensington Townhouse, London' },
  { quote: '"The way they handled the listed building consent process alone was worth it. Meticulous, respectful, and deeply knowledgeable about heritage."', name: 'Heritage England Review Panel', project: 'Aldgate Chapel, London' },
  { quote: '"Our office feels nothing like an office. People walk in and exhale. That was exactly the brief — and they nailed it."', name: 'Marcus Webb, CEO', project: 'Meridian House, London' },
  { quote: '"They understood that a community building needs to belong to everyone. The pavilion feels open, generous, and completely unpretentious."', name: 'Cllr. Diane Foster', project: 'Southwark Pavilion, London' },
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all')
  const [activePage, setActivePage] = useState(1)

  useScrollReveal()
  useSectionDividers()
  useImageFade()
  useMobileGrayscale()

  // Hero reveal
  useEffect(() => {
    const reveals = document.querySelectorAll('.proj-hero .reveal')
    let delay = 400
    reveals.forEach((el) => {
      setTimeout(() => el.classList.add('visible'), delay)
      delay += 160
    })
  }, [])

  // proj-reveal observer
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
    document.querySelectorAll('.proj-reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Process steps directional animation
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
    document.querySelectorAll('.proj-step[data-dir]').forEach((el) => observer.observe(el))

    const track = document.querySelector('.proj-process__track')
    if (track) {
      const trackObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) track.classList.add('track-visible')
            else track.classList.remove('track-visible')
          })
        },
        { threshold: 0.15 }
      )
      trackObs.observe(track)
    }

    return () => observer.disconnect()
  }, [])

  // Counter animation for stats
  useEffect(() => {
    const nums = document.querySelectorAll<HTMLElement>('.proj-stat__num[data-target]')
    if (!nums.length) return

    function animateNum(el: HTMLElement) {
      const target = parseInt(el.dataset.target ?? '0')
      const suffix = el.dataset.suffix || ''
      const duration = 1500
      const start = performance.now()
      function step(now: number) {
        const elapsed = now - start
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        el.textContent = Math.round(eased * target) + suffix
        if (progress < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) animateNum(entry.target as HTMLElement)
          else entry.target.textContent = '0'
        })
      },
      { threshold: 0.3 }
    )
    nums.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const filtered = PROJECTS.filter((p) => activeFilter === 'all' || p.category === activeFilter)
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
      <section className="proj-hero">
        <div className="proj-hero__bg">
          <img src="/images/projects/projects-hero-section-3.webp" alt="Our Projects" loading="eager" />
        </div>
        <div className="proj-hero__overlay"></div>
        <div className="proj-hero__content">
          <span className="proj-hero__label reveal">Selected Works</span>
          <h1 className="proj-hero__title reveal">Spaces That<br />Speak For Themselves.</h1>
          <p className="proj-hero__sub reveal">
            A curated collection of residential, commercial, and restoration projects — each one a testament to restraint, precision, and an unwavering commitment to craft.
          </p>
        </div>
      </section>

      {/* ─── PROJECTS GRID ─── */}
      <section className="home-projects" id="projects" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="home-projects__container">
          <div className="home-projects__header">
            <h2 className="home-projects__title">Work We Are Proud Of</h2>
            <div className="home-projects__filters">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  className={`filter-btn${activeFilter === f ? ' active' : ''}`}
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
                      <img src={project.image} alt={project.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ fontSize: '14px', fontWeight: 300, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff' }}>{project.title}</h3>
                        <p style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>{project.location} &bull; {project.year}</p>
                      </div>
                      <span className="material-symbols-outlined project-card__arrow-icon" style={{ fontSize: '18px', opacity: 0, transition: 'opacity 0.3s', color: '#fff' }}>arrow_outward</span>
                    </div>
                  </Link>
                </div>
              )
            })}
          </div>

          {totalPages > 1 && (
            <div className="home-projects__pagination">
              <button
                onClick={() => activePage > 1 && setActivePage(activePage - 1)}
                disabled={activePage === 1}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', background: 'transparent', border: 'none', color: activePage === 1 ? '#374151' : '#6b7280', cursor: activePage === 1 ? 'default' : 'none', transition: 'color 0.25s' }}
                onMouseEnter={(e) => activePage > 1 && (e.currentTarget.style.color = '#fff')}
                onMouseLeave={(e) => activePage > 1 && (e.currentTarget.style.color = '#6b7280')}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>west</span> Prev
              </button>
              <div style={{ display: 'flex', gap: '24px' }}>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    onClick={() => setActivePage(num)}
                    style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', background: 'transparent', border: 'none', color: num === activePage ? '#fff' : '#4b5563', borderBottom: num === activePage ? '1px solid #fff' : 'none', paddingBottom: num === activePage ? '2px' : '0', cursor: 'none', transition: 'color 0.25s' }}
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
                style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', background: 'transparent', border: 'none', color: activePage === totalPages ? '#374151' : '#6b7280', cursor: activePage === totalPages ? 'default' : 'none', transition: 'color 0.25s' }}
                onMouseEnter={(e) => activePage < totalPages && (e.currentTarget.style.color = '#fff')}
                onMouseLeave={(e) => activePage < totalPages && (e.currentTarget.style.color = '#6b7280')}
              >
                Next <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>east</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="proj-stats" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="proj-stats__inner">
          {STATS.map((stat, i) => (
            <div key={stat.label} className={`proj-reveal proj-stagger-${i + 1}`}>
              <div className="proj-stat__box">
                <span className="proj-stat__num" data-target={stat.target} data-suffix={stat.suffix}>0</span>
              </div>
              <span className="proj-stat__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section className="proj-process" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="proj-process__header">
          <span className="proj-process__label proj-reveal">How It Works</span>
          <h2 className="proj-process__heading proj-reveal proj-stagger-1">Our Project Journey</h2>
        </div>
        <div className="proj-process__track">
          {PROCESS_STEPS.map((step) => (
            <div key={step.icon} className="proj-step" data-dir={step.dir} style={{ transitionDelay: step.delay }}>
              <div className="proj-step__icon">
                <span className="material-symbols-outlined">{step.icon}</span>
              </div>
              <h3 className="proj-step__title">{step.title}</h3>
              <p className="proj-step__desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="proj-testimonials" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="proj-testimonials__header">
          <span className="proj-testimonials__label proj-reveal">Client Words</span>
          <h2 className="proj-testimonials__heading proj-reveal proj-stagger-1">What They Say</h2>
        </div>
        <div className="proj-testimonials__track">
          <div className="proj-testimonials__marquee">
            {/* Original + duplicate for seamless loop */}
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
              <div key={i} className="proj-testimonial">
                <p className="proj-testimonial__quote">{t.quote}</p>
                <p className="proj-testimonial__name">{t.name}</p>
                <p className="proj-testimonial__project">{t.project}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
