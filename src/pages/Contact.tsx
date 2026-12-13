import { useState, useEffect, useRef, useCallback, type SubmitEvent } from 'react'
import SectionDivider from '../components/SectionDivider'
import useSectionDividers from '../hooks/useSectionDividers'

const BUBBLE_TEXTS = [
  ["We'd love to build a new home in Sussex...", "Looking for a modern extension design", "Can you help with planning permission?"],
  ["Our budget is around £500k", "We need 4 bedrooms and a studio", "Thinking about sustainable materials"],
  ["We have a plot overlooking the coast", "The site is in a conservation area", "We want floor-to-ceiling glazing"],
  ["When can we schedule a visit?", "How long does the process take?", "Do you work outside London?"],
  ["We love the Glass Pavilion project", "Looking for something minimalist", "Heritage restoration of a barn"],
  ["Can we see some 3D renders first?", "We'd like an open-plan layout", "Natural light is our priority"],
]

const CARDS = [
  { icon: 'location_on', label: 'Studio Address', value: <address>14 Whitfield Street<br />Fitzrovia, London<br />W1T 2RH, United Kingdom</address>, delay: '0s' },
  { icon: 'mail', label: 'Email', value: <><span style={{ color: 'var(--grey-300)' }}>studio@dabiarchitects.com</span><p className="contact-card__note">We aim to respond within 48 hours.</p></>, delay: '0.1s' },
  { icon: 'call', label: 'Telephone', value: <><span style={{ color: 'var(--grey-300)' }}>+44 (0)20 7123 4567</span><p className="contact-card__note">Mon – Fri, 9:00 – 18:00 GMT</p></>, delay: '0.2s' },
  { icon: 'schedule', label: 'Working Hours', value: <>Monday – Friday<br />9:00 AM – 6:00 PM GMT<p className="contact-card__note">Closed on weekends & bank holidays.</p></>, delay: '0.3s' },
  { icon: 'group', label: 'Follow the Studio', value: <div className="contact-card__social"><span style={{ color: 'var(--grey-300)' }}>Instagram →</span><span style={{ color: 'var(--grey-300)' }}>LinkedIn →</span></div>, delay: '0.4s' },
  { icon: 'map', label: 'Find Us', value: <><span style={{ color: 'var(--grey-300)' }}>Open in Google Maps →</span><p className="contact-card__note">Nearest tube: Goodge Street (Northern Line)</p></>, delay: '0.5s' },
]

function BubbleText({ texts, startDelay }: { texts: string[]; startDelay: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let textIdx = 0, charIdx = 0, isTyping = true
    let currentText = texts[0]
    let timeoutId: number

    const run = () => {
      if (isTyping) {
        charIdx++
        el.textContent = currentText.substring(0, charIdx)
        if (charIdx >= currentText.length) {
          isTyping = false
          timeoutId = window.setTimeout(run, 2000)
          return
        }
        timeoutId = window.setTimeout(run, 60 + Math.random() * 40)
      } else {
        charIdx--
        el.textContent = currentText.substring(0, charIdx)
        if (charIdx <= 0) {
          isTyping = true
          textIdx = (textIdx + 1) % texts.length
          currentText = texts[textIdx]
          timeoutId = window.setTimeout(run, 800)
          return
        }
        timeoutId = window.setTimeout(run, 30)
      }
    }
    timeoutId = window.setTimeout(run, startDelay)
    return () => clearTimeout(timeoutId)
  }, [texts, startDelay])

  return <span className="chat-bubble__text" ref={ref}></span>
}

export default function Contact() {
  const [enqFlipped, setEnqFlipped] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)

  useSectionDividers()

  // Card reveal observer
  useEffect(() => {
    const cards = document.querySelectorAll('.contact-card')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view')
          else entry.target.classList.remove('in-view')
        })
      },
      { threshold: 0.1 }
    )
    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  const handleFormSubmit = useCallback((e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setToastVisible(true)
    e.currentTarget.reset()
    setTimeout(() => setToastVisible(false), 6000)
  }, [])

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="contact-hero">
        <div className="chat-bubble chat-bubble--1"><BubbleText texts={BUBBLE_TEXTS[0]} startDelay={500} /></div>
        <div className="chat-bubble chat-bubble--alt chat-bubble--2"><BubbleText texts={BUBBLE_TEXTS[1]} startDelay={1700} /></div>
        <div className="chat-bubble chat-bubble--3"><BubbleText texts={BUBBLE_TEXTS[2]} startDelay={2900} /></div>
        <div className="chat-bubble chat-bubble--alt chat-bubble--4"><BubbleText texts={BUBBLE_TEXTS[3]} startDelay={4100} /></div>
        <div className="chat-bubble chat-bubble--5"><BubbleText texts={BUBBLE_TEXTS[4]} startDelay={5300} /></div>
        <div className="chat-bubble chat-bubble--alt chat-bubble--6"><BubbleText texts={BUBBLE_TEXTS[5]} startDelay={6500} /></div>

        <div className="contact-hero__content">
          <h1 className="contact-hero__title">
            Let's Chat<span className="dot dot--1">.</span><span className="dot dot--2">.</span><span className="dot dot--3">.</span>
          </h1>
          <p className="contact-hero__sub">
            Every project begins with a conversation. Tell us about your vision, your site, your timeline — and we will take it from there.
          </p>
          <div className="contact-hero__dots">
            <div className="contact-hero__dot"></div>
            <div className="contact-hero__dot"></div>
            <div className="contact-hero__dot"></div>
          </div>
        </div>
      </section>

      {/* ─── INFO CARDS ─── */}
      <section className="contact-cards">
        <SectionDivider />
        <div className="container">
          <div className="contact-cards__grid">
            {CARDS.map((card) => (
              <div key={card.icon} className="contact-card" style={{ transitionDelay: card.delay }}>
                <div className="contact-card__header">
                  <div className="contact-card__icon"><span className="material-symbols-outlined">{card.icon}</span></div>
                  <p className="contact-card__label">{card.label}</p>
                </div>
                <div className="contact-card__value">{card.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ENQUIRY FORM ─── */}
      <section className="contact-form-section" style={{ position: 'relative' }}>
        <SectionDivider />
        <div className="container">
          <div className={`enq-flip${enqFlipped ? ' flipped' : ''}`}>
            <div className="enq-flip__inner">

              {/* FRONT */}
              <div className="enq-flip__front">
                <p className="enq-front__tag">Dabi Architects</p>
                <div className="enq-front__center">
                  <h2 className="enq-front__heading">New<br /><em>Enquiry.</em></h2>
                  <p className="enq-front__desc">Every great project begins with a conversation. Tell us about your vision, your site, and your timeline — we will take it from there.</p>
                </div>
                <div className="enq-front__bottom">
                  <div className="enq-front__info">
                    <p>studio@dabiarchitects.com</p>
                    <p>+44 (0)20 7123 4567</p>
                  </div>
                  <button className="enq-front__btn" onClick={() => setEnqFlipped(true)}>
                    Begin Enquiry
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </div>

              {/* BACK */}
              <div className="enq-flip__back">
                <div className="enq-back__top">
                  <h3 className="enq-back__title"><span>New Enquiry</span>Tell Us About Your Project</h3>
                  <button className="enq-back__close" onClick={() => setEnqFlipped(false)}>
                    <span className="material-symbols-outlined">arrow_back</span>
                    Back
                  </button>
                </div>
                <form onSubmit={handleFormSubmit}>
                  <div className="sf-group">
                    <div className="sf-row">
                      <div className="sf-field">
                        <label>First Name</label>
                        <input type="text" name="first_name" placeholder="Your first name" required autoComplete="given-name" />
                      </div>
                      <div className="sf-field">
                        <label>Last Name</label>
                        <input type="text" name="last_name" placeholder="Your last name" required autoComplete="family-name" />
                      </div>
                    </div>
                    <div className="sf-row">
                      <div className="sf-field">
                        <label>Email Address</label>
                        <input type="email" name="email" placeholder="your@email.com" required autoComplete="email" />
                      </div>
                      <div className="sf-field">
                        <label>Phone Number</label>
                        <input type="tel" name="phone" placeholder="+44 (0)" required autoComplete="tel" />
                      </div>
                    </div>
                    <div className="sf-field">
                      <label>Project Type</label>
                      <select name="project_type" required defaultValue="">
                        <option value="" disabled>Select a category</option>
                        <option value="residential-new">Residential — New Build</option>
                        <option value="residential-ext">Residential — Extension / Refurbishment</option>
                        <option value="commercial">Commercial Architecture</option>
                        <option value="restoration">Heritage Restoration</option>
                        <option value="interior">Interior Architecture</option>
                        <option value="urban">Urban Design</option>
                        <option value="other">Other / Not sure yet</option>
                      </select>
                    </div>
                    <div className="sf-row">
                      <div className="sf-field">
                        <label>Project Location</label>
                        <input type="text" name="location" placeholder="City or country" required />
                      </div>
                      <div className="sf-field">
                        <label>Approximate Budget</label>
                        <select name="budget" required defaultValue="">
                          <option value="" disabled>Select a range</option>
                          <option value="under-250k">Under $250,000</option>
                          <option value="250-500k">$250k – $500k</option>
                          <option value="500k-1m">$500k – $1m</option>
                          <option value="1m-3m">$1m – $3m</option>
                          <option value="over-3m">Over $3m</option>
                          <option value="tbd">To be discussed</option>
                        </select>
                      </div>
                    </div>
                    <div className="sf-field">
                      <label>Tell Us About Your Project</label>
                      <textarea name="message" placeholder="Describe your vision, your site, your timeline — or simply say hello." required></textarea>
                    </div>
                  </div>
                  <div className="sf-submit">
                    <p className="sf-submit__note">Treated with complete confidentiality. We respond within 48 hours.</p>
                    <button type="submit" className="sf-submit__btn">Send Enquiry →</button>
                  </div>
                </form>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ─── TOAST ─── */}
      <div className={`enq-toast${toastVisible ? ' visible' : ''}`}>
        <span className="material-symbols-outlined enq-toast__icon">mark_email_read</span>
        <p className="enq-toast__text">Thank you. Our team typically reviews and responds to new enquiries within 24–48 hours.</p>
        <button className="sf-submit__btn" style={{ padding: '10px 24px', fontSize: '12px' }} onClick={() => setToastVisible(false)}>Close</button>
      </div>
    </>
  )
}
