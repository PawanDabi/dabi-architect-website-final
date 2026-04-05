import { useState, useEffect, useCallback } from 'react'
import SectionDivider from '../components/SectionDivider'
import useScrollReveal from '../hooks/useScrollReveal'
import useHeroReveal from '../hooks/useHeroReveal'
import useSectionDividers from '../hooks/useSectionDividers'
import useImageFade from '../hooks/useImageFade'
import useMobileGrayscale from '../hooks/useMobileGrayscale'

const SERVICE_ROWS = [
  {
    num: '01', layout: 'tl', title: 'Residential Architecture',
    desc: 'New homes, extensions, and interior renovations for private clients. We design spaces that are deeply personal — shaped by how you live, not by convention.',
    list: ['New Build Residences', 'Extensions & Loft Conversions', 'Interior Architecture', 'Landscape Integration'],
    image: '/images/services/residential-architecture.jpg', alt: 'Residential Architecture',
    textStyle: { marginBottom: '32px', marginRight: '32px' },
  },
  {
    num: '02', layout: 'il', title: 'Commercial Architecture',
    desc: 'Offices, cultural institutions, hospitality, and mixed-use developments. Spaces that perform commercially while expressing a clear architectural identity.',
    list: ['Office & Workspace Design', 'Retail & Hospitality', 'Cultural & Civic Buildings', 'Mixed-Use Developments'],
    image: '/images/services/commercial-architecture.jpg', alt: 'Commercial Architecture',
    textStyle: { marginTop: '32px', marginLeft: '32px', marginBottom: '32px' },
  },
  {
    num: '03', layout: 'tl', title: 'Heritage Restoration',
    desc: 'Sensitive interventions on listed and historic buildings. We work within the constraints of conservation with care for what already exists — and for what should endure.',
    list: ['Listed Building Consent', 'Conservation Area Work', 'Structural Remediation', 'Adaptive Reuse'],
    image: '/images/services/heritage-restoration.jpg', alt: 'Heritage Restoration',
    textStyle: { marginTop: '32px', marginRight: '32px', marginBottom: '32px' },
  },
  {
    num: '04', layout: 'il', title: 'Urban Planning and Masterplanning',
    desc: 'Large-scale site strategies and urban design frameworks that shape how people move through, inhabit, and experience a place over time.',
    list: ['Masterplan Design', 'Mixed-Use Strategies', 'Public Realm Design', 'Development Frameworks'],
    image: '/images/services/urban-planning.jpg', alt: 'Urban Planning',
    textStyle: { marginTop: '32px', marginLeft: '32px' },
  },
]

const PILLARS = [
  { icon: 'draw', title: 'Studio-Led Design', desc: 'Every project is led personally by Craig Harrison — not delegated to a junior team. You get the full attention of the principal architect, from first sketch to final build.' },
  { icon: 'target', title: 'Vision to Reality', desc: 'Bringing your project to life requires more than a good idea — it demands precision, intention, and a thoughtful process executed with absolute conviction.' },
  { icon: 'map', title: 'Eliminate Guesswork', desc: 'With a structured brief, precise drawings, and clear specifications, every decision is made with confidence — no surprises, no ambiguity, no wasted time.' },
  { icon: 'home_work', title: 'Crafted and Considered', desc: 'Every building we deliver is both architecturally resolved and deeply functional — spaces that work as beautifully as they look.' },
  { icon: 'front_hand', title: 'Simple Handover', desc: 'A comprehensive documentation package that makes it straightforward to pass on to your contractor, builder, or tradespeople — ready to build from day one.' },
]

const STEPS = [
  { num: '01', dir: 'left', title: 'Initial Consultation', desc: 'We meet on site or in studio to understand your vision, constraints, and ambitions. No charge. No obligation. Just an honest conversation.', delay: '0s' },
  { num: '02', dir: 'top', title: 'Site and Brief Analysis', desc: 'A thorough appraisal of the site: topography, planning context, orientation, neighbouring buildings, and the particular character of the place.', delay: '0.1s' },
  { num: '03', dir: 'right', title: 'Concept Design', desc: 'We present a design concept — sketches, moodboards, and early spatial diagrams — to establish the architectural direction before committing to detail.', delay: '0.2s' },
  { num: '04', dir: 'left', title: 'Planning and Approvals', desc: 'We prepare and submit all planning documentation. We handle listed building consents, conservation area applications, and pre-application discussions.', delay: '0.1s' },
  { num: '05', dir: 'bottom', title: 'Technical Design', desc: 'Detailed construction drawings, material specifications, and contractor coordination packages — everything required to build to the highest standard.', delay: '0.2s' },
  { num: '06', dir: 'right', title: 'Construction and Handover', desc: 'We remain on site throughout construction — inspecting, resolving, and ensuring the built work matches the designed intent at every stage.', delay: '0.3s' },
]

const DELIVERABLES = [
  { id: 'modal-01', num: '01', title: 'Planning Drawings', desc: 'Fully dimensioned floor plans, sections, and elevations prepared for local authority submission.', delay: '0s',
    details: [
      { title: '2D Floor Plans', desc: 'Dimensioned plans showing room layouts, wall positions, openings, and spatial relationships at each level of the building.' },
      { title: 'Sections & Elevations', desc: 'Vertical cuts and external faces showing heights, roof profiles, window positions, and material zones across all facades.' },
      { title: 'Site & Location Plans', desc: 'Ordnance Survey based drawings showing the site boundary, orientation, neighbouring buildings, and relationship to the street.' },
      { title: 'Existing vs Proposed', desc: 'Side-by-side comparison drawings showing the current state and the proposed changes — required for most planning applications.' },
      { title: 'Planning Statement', desc: 'A written document explaining the design rationale, policy compliance, and contextual justification for the proposed development.' },
      { title: 'Heritage Drawings', desc: 'Specialist drawings for listed building applications — recording existing fabric and clearly identifying proposed interventions.' },
    ]},
  { id: 'modal-02', num: '02', title: '3D Visualisations', desc: 'Photo-realistic renders and spatial walkthroughs so you see and refine the design before a single brick is laid.', delay: '0.07s',
    details: [
      { title: 'Exterior Renders', desc: 'High-resolution images showing the building from key viewpoints — daylight, dusk, and seasonal conditions to understand presence and materiality.' },
      { title: 'Interior Renders', desc: 'Room-level visualisations showing light, material, furniture, and spatial quality — giving a true sense of how each space will feel.' },
      { title: 'Aerial Perspectives', desc: "Bird's-eye views showing the building in context — useful for planning submissions and understanding site coverage and massing." },
      { title: 'Animated Walkthroughs', desc: 'A moving camera path through the building — ideal for client presentations, planning appeals, and communicating spatial sequence.' },
      { title: 'Material & Lighting Studies', desc: 'Comparative renders testing alternative material combinations and lighting scenarios so you can make confident design decisions.' },
      { title: 'VR-Ready Models', desc: 'Immersive virtual reality models allowing you to walk through the designed space at 1:1 scale before construction begins.' },
    ]},
  { id: 'modal-03', num: '03', title: 'Material Specifications', desc: 'Curated material palettes with detailed specifications — stone, timber, glass, and metal — sourced from trusted suppliers.', delay: '0.14s',
    details: [
      { title: 'Stone & Masonry', desc: 'Specification of natural stone, brick, and block — including supplier, grade, coursing pattern, joint finish, and fixing method.' },
      { title: 'Timber & Cladding', desc: 'Species, grade, treatment, profile, and fixing details for all structural and decorative timber — internal and external.' },
      { title: 'Glass & Glazing', desc: 'U-values, frame types, glass specification, and hardware for all windows, doors, rooflights, and structural glazing elements.' },
      { title: 'Metal & Structural', desc: 'Steelwork, aluminium cladding, copper roofing, and bespoke metalwork — with finish, gauge, and fabrication requirements.' },
      { title: 'Finishes & Surfaces', desc: 'Internal wall, floor, and ceiling finishes — plaster, render, screed, tile, and joinery — with product references and colour schedules.' },
      { title: 'Sample Boards', desc: 'Physical material sample boards presented at key design reviews so you can see, touch, and approve every material before ordering.' },
    ]},
  { id: 'modal-04', num: '04', title: 'Contractor Coordination', desc: 'Tender packages, contractor interviews, and on-site inspection throughout construction — protecting quality at every stage.', delay: '0.21s',
    details: [
      { title: 'Tender Packages', desc: 'A complete set of drawings, specifications, and schedules issued to contractors for competitive pricing — structured for clear, comparable returns.' },
      { title: 'Contractor Selection', desc: 'Interview, assessment, and recommendation of shortlisted contractors — based on quality, programme, price, and track record.' },
      { title: 'Site Inspections', desc: 'Regular visits throughout construction to review progress, inspect workmanship, and issue instructions — protecting the design intent on site.' },
      { title: 'Snagging & Quality', desc: 'A detailed snagging inspection at practical completion — identifying and resolving every defect before the project is formally handed over.' },
      { title: 'Progress Reporting', desc: 'Regular written reports keeping you informed on programme, costs, decisions, and any issues arising on site — no surprises.' },
      { title: 'Contract Administration', desc: 'Formal administration of the building contract — certifying payments, issuing instructions, and managing variations throughout the build.' },
    ]},
  { id: 'modal-05', num: '05', title: 'As-Built Documentation', desc: 'Complete record drawings and handover documentation delivered at project completion for your records and future reference.', delay: '0.28s',
    details: [
      { title: 'Record Drawings', desc: 'Updated floor plans, sections, and elevations reflecting the building as actually constructed — including any changes made during the build.' },
      { title: 'O&M Manuals', desc: 'Operation and maintenance manuals for all building systems — heating, ventilation, electrical, and specialist installations.' },
      { title: 'Warranties & Certificates', desc: 'Compiled guarantees, structural warranties, building regulation certificates, and specialist system certifications in a single organised pack.' },
      { title: 'Handover Pack', desc: 'A clearly structured digital and physical handover pack — containing all drawings, specifications, product data sheets, and contact information.' },
      { title: 'Photographic Record', desc: 'A professional photographic archive of the completed project — for your records, for planning purposes, and for future publications or sale.' },
      { title: 'BIM Model', desc: 'A final 3D building information model of the completed structure — useful for future alterations, extensions, or facilities management.' },
    ]},
]

export default function Services() {
  const [activeModal, setActiveModal] = useState(null)

  useScrollReveal()
  useSectionDividers()
  useImageFade()
  useMobileGrayscale()

  // Hero reveal
  useEffect(() => {
    const reveals = document.querySelectorAll('.svc-hero .reveal')
    let delay = 400
    reveals.forEach((el) => {
      setTimeout(() => el.classList.add('visible'), delay)
      delay += 160
    })
  }, [])

  // Step reveal with directional animations
  useEffect(() => {
    const steps = document.querySelectorAll('.svc-step[data-dir]')
    if (!steps.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
          } else {
            entry.target.classList.remove('in-view')
          }
        })
      },
      { threshold: 0.15 }
    )

    steps.forEach((step) => observer.observe(step))
    return () => observer.disconnect()
  }, [])

  const openModal = useCallback((id) => {
    setActiveModal(id)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeModal = useCallback(() => {
    setActiveModal(null)
    document.body.style.overflow = ''
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [closeModal])

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="svc-hero">
        <div className="svc-hero__bg">
          <img src="/images/services/services-hero-image-2.jpg" alt="Architecture studio interior" loading="eager" />
          <div className="svc-hero__overlay"></div>
        </div>
        <div className="svc-hero__content">
          <span className="svc-hero__label reveal">What We Do</span>
          <h1 className="svc-hero__title reveal">Architecture<br />as a service.</h1>
          <p className="svc-hero__sub reveal">
            From the first sketch to the final handover — a complete architectural service shaped by your vision and the demands of each site.
          </p>
        </div>
      </section>

      {/* ─── INTRO ─── */}
      <section className="svc-intro" style={{ position: 'relative', marginTop: 'clamp(80px, 10vw, 140px)' }}>
        <SectionDivider />
        <div className="svc-intro__inner">
          <div>
            <span className="svc-intro__label reveal">Our Approach</span>
            <h2 className="svc-intro__heading reveal">Every project begins with listening — not drawing.</h2>
          </div>
          <div>
            <p className="svc-intro__body reveal">
              We offer a full spectrum of architectural services — from initial site appraisal and planning advice through to technical design and construction oversight. Our work spans residential, commercial, and heritage projects across the United Kingdom and Europe.
            </p>
            <p className="svc-intro__body reveal" style={{ marginTop: '20px' }}>
              Each engagement is led personally by Craig Harrison. We do not outsource design. We do not dilute our attention across dozens of simultaneous projects. The result is architecture that is genuinely resolved — in every detail, at every scale.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SERVICE ROWS ─── */}
      <section className="svc-services" style={{ position: 'relative' }}>
        <div className="svc-services__inner">
          {SERVICE_ROWS.map((row) => (
            <div key={row.num} className={`svc-row svc-row--${row.layout}`}>
              <div className="svc-row__text reveal" style={row.textStyle}>
                <span className="svc-row__num" style={{ fontSize: '15px' }}>{row.num}</span>
                <h3 className="svc-row__title">{row.title}</h3>
                <p className="svc-row__desc">{row.desc}</p>
                <ul className="svc-row__list">
                  {row.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="svc-row__img">
                <img src={row.image} alt={row.alt} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PILLARS ─── */}
      <section className="svc-pillars" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="svc-pillars__inner">
          <div className="svc-pillars__header reveal">
            <p className="svc-pillars__label" style={{ fontSize: '13px' }}>Resolved. Purposeful. Built to Endure.</p>
            <h2 className="svc-pillars__heading">A Full-Service Architecture Practice</h2>
          </div>
          <div className="svc-pillars__grid">
            {PILLARS.map((p, i) => (
              <div key={p.icon} className="svc-pillar reveal" style={{ transitionDelay: `${i * 0.07}s` }}>
                <div className="svc-pillar__icon">
                  <span className="material-symbols-outlined">{p.icon}</span>
                </div>
                <h3 className="svc-pillar__title">{p.title}</h3>
                <p className="svc-pillar__desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section className="svc-process" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="svc-process__inner">
          <div className="svc-process__header">
            <p className="label reveal" style={{ fontSize: '14px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '20px' }}>How We Work</p>
            <h2 className="svc-process__heading reveal">A process built on clarity and conviction.</h2>
            <p className="svc-process__sub reveal">
              We guide every client through a structured sequence — from the first conversation to the moment you step into a finished building. Each stage is led with transparency and precision.
            </p>
          </div>
          <div className="svc-process__steps">
            {STEPS.map((step) => (
              <div key={step.num} className="svc-step" data-dir={step.dir} style={{ transitionDelay: step.delay }}>
                <span className="svc-step__num">{step.num}</span>
                <h3 className="svc-step__title">{step.title}</h3>
                <p className="svc-step__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DELIVERABLES ─── */}
      <section className="svc-deliver" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="svc-deliver__inner">
          <div className="svc-deliver__left reveal">
            <p className="label" style={{ fontSize: '15px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '20px' }}>What You Receive</p>
            <h2 className="svc-deliver__heading">Every project. Every detail. Delivered.</h2>
            <hr className="svc-deliver__rule" />
            <p className="svc-deliver__body">
              Our documentation sets are thorough, precise, and builder-ready. We do not leave interpretation to chance. What is drawn is what gets built.
            </p>
            <p className="svc-deliver__body" style={{ marginTop: '16px' }}>
              We also offer standalone services — planning applications, feasibility studies, and design reviews — for clients who require targeted advice rather than full project management.
            </p>
            <div className="svc-deliver__arrow">
              <span className="material-symbols-outlined">arrow_forward</span>
            </div>
          </div>
          <div className="svc-deliver__items">
            {DELIVERABLES.map((d) => (
              <div key={d.id} className="svc-deliver__item reveal" style={{ transitionDelay: d.delay }} onClick={() => openModal(d.id)}>
                <span className="svc-deliver__item-num">{d.num}</span>
                <div className="svc-deliver__item-content">
                  <p className="svc-deliver__item-title">{d.title}</p>
                  <p className="svc-deliver__item-desc">{d.desc}</p>
                </div>
                <span className="svc-deliver__item-plus"><span className="material-symbols-outlined">arrow_forward</span></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MODALS ─── */}
      <div className={`dlv-overlay${activeModal ? ' open' : ''}`} onClick={closeModal}></div>
      {DELIVERABLES.map((d) => (
        <div key={d.id} className={`dlv-modal${activeModal === d.id ? ' open' : ''}`}>
          <button className="dlv-modal__close" aria-label="Close" onClick={closeModal}>&times;</button>
          <p className="dlv-modal__num">{d.num}</p>
          <h3 className="dlv-modal__title">{d.title}</h3>
          <p className="dlv-modal__intro">{d.details ? d.desc.replace(/\.$/, '') + ' — fully compliant, clearly annotated, and ready for approval.' : d.desc}</p>
          {d.details && (
            <div className="dlv-modal__grid">
              {d.details.map((item) => (
                <div key={item.title} className="dlv-modal__item">
                  <p className="dlv-modal__item-title">{item.title}</p>
                  <p className="dlv-modal__item-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

    </>
  )
}
