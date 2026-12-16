import { Fragment, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Lenis from 'lenis'
import { cafe, closing, photos } from './content'

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

// Smooth wheel scrolling on desktop. Touch keeps native scrolling, which is already smooth.
export const lenis = reduce ? null : new Lenis({ autoRaf: true })

const toTop = () => (lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0))

// Four pages don't need a routing library: pathname + history API.
// Page changes run through the browser's View Transitions (styled in styles.css); without support they swap instantly.
export function usePath() {
  const [path, setPath] = useState(location.pathname)
  useEffect(() => {
    const swap = () => {
      flushSync(() => setPath(location.pathname))
      toTop()
    }
    const onPop = () => (document.startViewTransition && !reduce ? document.startViewTransition(swap) : swap())
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])
  return path
}

export function Link({ to, ...rest }) {
  const onClick = (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    if (to === location.pathname) return lenis ? lenis.scrollTo(0) : scrollTo(0, 0)
    history.pushState(null, '', to)
    dispatchEvent(new PopStateEvent('popstate'))
  }
  return <a href={to} onClick={onClick} {...rest} />
}

// Shows the photo, or a labelled placeholder naming the file it is waiting for.
export function Img({ photo, className = '', eager, fallback }) {
  const [broken, setBroken] = useState(false)
  if (broken)
    return (
      fallback ?? (
        <div className={`ph ${className}`} role="img" aria-label={photo.alt}>
          <span>{photo.src.split('/').pop()}</span>
          <small>{photo.alt}</small>
        </div>
      )
    )
  return (
    <img
      className={className}
      src={photo.src}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setBroken(true)}
    />
  )
}

const pages = [
  ['/story', 'Our Story'],
  ['/menu', 'Our Menu'],
  ['/visit', 'Visit Us'],
]

function NavLinks({ path }) {
  return pages.map(([to, label]) => (
    <Link key={to} to={to} aria-current={path === to ? 'page' : undefined}>
      {label}
    </Link>
  ))
}

export function Nav({ path }) {
  return (
    <header className="nav">
      <Link to="/" className="nav-logo" aria-label={`${cafe.name}, home`}>
        <Img photo={photos.logo} eager fallback={<span className="logo-ph">KCH</span>} />
      </Link>
      <nav className="nav-links" aria-label="Main">
        <NavLinks path={path} />
      </nav>
    </header>
  )
}

// Rubber ink stamp: ring text between rules, a word in the middle, worn by a noise mask.
// (The home receipt uses the drawn logo stamp, public/photos/logo-stamp.webp, with the same .stamp class.)
// Ids repeat if two stamps share a page; harmless, the defs are identical.
export function Stamp({ className, children }) {
  return (
    <svg className={`stamp ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <path id="stamp-ring" d="M15 50a35 35 0 1 1 70 0a35 35 0 1 1-70 0" />
        <filter id="stamp-ink">
          <feTurbulence type="fractalNoise" baseFrequency="0.4" numOctaves="2" seed="7" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 0 0 0 3" />
          <feComposite in="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <g filter="url(#stamp-ink)" fill="none" stroke="currentColor">
        <circle cx="50" cy="50" r="47" strokeWidth="2.4" />
        <circle cx="50" cy="50" r="43.5" strokeWidth="0.8" />
        <circle cx="50" cy="50" r="30" strokeWidth="0.8" />
        <text className="stamp-ring" fill="currentColor" stroke="none">
          <textPath href="#stamp-ring" textLength="218" lengthAdjust="spacing">
            FRESHLY BREWED · KORAPUT ·
          </textPath>
        </text>
        <text className="stamp-word" x="50" y="55" textAnchor="middle" fill="currentColor" stroke="none">
          {children}
        </text>
      </g>
    </svg>
  )
}

export function Gallery() {
  const track = useRef(null)
  const next = () => {
    const t = track.current
    const step = t.firstElementChild.offsetWidth
    const atEnd = t.scrollLeft + t.clientWidth >= t.scrollWidth - 8
    t.scrollTo({ left: atEnd ? 0 : t.scrollLeft + step, behavior: reduce ? 'auto' : 'smooth' })
  }
  return (
    <section className="gallery" aria-label="Photos of the café">
      <div className="gallery-track" ref={track} tabIndex={0}>
        {photos.gallery.map((ph, i) => (
          <figure key={i}>
            <Img photo={ph} />
          </figure>
        ))}
      </div>
      <button className="gallery-next" onClick={next} aria-label="Show next photo">
        Next
      </button>
    </section>
  )
}

export const tel = `tel:${cafe.phone.replace(/\s/g, '')}`
export const whatsappLink = (text = 'Hi! I found you on your website.') =>
  `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(text)}`

// ---------- Closing: Caffevia's call-to-action + footer (layout and motion copied from its Webflow build) ----------

// Webflow SplitText: one span per letter, numbered with --i (and the total as --n on the wrapper).
// Words stay unbreakable; "\n" becomes a line break.
function split(text) {
  let i = 0
  const lines = text.split('\n').map((line, l) => (
    <Fragment key={l}>
      {l > 0 && <> <br /></>}
      {line.split(' ').map((w, k) => (
        <Fragment key={k}>
          {k > 0 && ' '}
          <span className="word">
            {[...w].map((c, j) => (
              <span key={j} className="char" style={{ '--i': i++ }}>
                {c}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </Fragment>
  ))
  return <span style={{ '--n': i }}>{lines}</span>
}

const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12h18M14 5l7 7-7 7" />
  </svg>
)

// Caffevia's pill + round arrow. Hover rolls the label up a letter at a time and turns the arrow 45°.
function ArrowButton({ href, dark, children }) {
  const label = split(children)
  return (
    <a className={`cbtn${dark ? ' cbtn-dark' : ''}`} href={href} target="_blank" rel="noreferrer">
      <span className="cbtn-box">
        <span className="cbtn-roll">
          <span className="cbtn-text">{label}</span>
          <span className="cbtn-text" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>
      <span className="cbtn-arrow">
        <ArrowUpRight />
      </span>
    </a>
  )
}

// Footer word: letters rise from the centre out (1.7s each, 1.7s stagger), scrubbed (scrub: 2) by the footer's
// top crossing mid-screen. GSAP eases a scrub with power3.out over 2s, so a timeline point p is reached at t(p).
const scrubAt = (p) => 2 * (1 - Math.cbrt(1 - p))
const sec = (x) => `${x.toFixed(3)}s`
function BigWord({ text }) {
  const c = (text.length - 1) / 2
  return [...text].map((ch, i) => {
    const s = Math.abs(i - c) / c / 2 // this letter's start, as a share of the whole timeline
    return (
      <span
        key={i}
        className="char"
        style={{
          '--in-delay': sec(scrubAt(s)),
          '--in-dur': sec(scrubAt(s + 0.5) - scrubAt(s)),
          '--out-delay': sec(scrubAt(0.5 - s)),
          '--out-dur': sec(scrubAt(1 - s) - scrubAt(0.5 - s)),
        }}
      >
        {ch === ' ' ? '\u00a0' : ch}
      </span>
    )
  })
}

// Webflow's own scroll to #top: easeInOutCubic, longer the further down you are.
function backToTop(e) {
  e.preventDefault()
  if (!lenis) return scrollTo(0, 0)
  lenis.scrollTo(0, {
    duration: (472.143 * Math.log(scrollY + 125) - 2000) / 1000,
    easing: (d) => (d < 0.5 ? 4 * d ** 3 : 4 * (d - 1) ** 3 + 1),
  })
}

const outLinks = [
  ['Instagram', cafe.instagram],
  ['WhatsApp', whatsappLink()],
  ['Directions', cafe.maps],
]

function Closing({ path }) {
  const root = useRef(null)

  // Caffevia's scroll triggers: [slide-all] and the title play once on entering the screen;
  // the CTA pictures and the footer word follow their section's top past mid-screen, both ways.
  useEffect(() => {
    const once = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), once.unobserve(e.target))),
    )
    root.current.querySelectorAll('.slide-all, .cta-title').forEach((el) => once.observe(el))
    const mid = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('in', e.boundingClientRect.top < e.rootBounds.bottom)),
      // root: document, not the default: inside another site's iframe (a portfolio preview) the default root
      // ignores rootMargin and leaves rootBounds null, so the footer word never showed
      { root: document, rootMargin: '0px 0px -50% 0px' },
    )
    root.current.querySelectorAll('.cta, .footer').forEach((el) => mid.observe(el))
    return () => {
      once.disconnect()
      mid.disconnect()
    }
  }, [])

  return (
    <div ref={root}>
      <section className="cta">
        <div className="cv-container cta-inner">
          <div className="cta-content">
            <h2 className="cta-title">{split(closing.title.join('\n'))}</h2>
            <p className="cta-text">{closing.text}</p>
          </div>
          <div className="slide-all">
            <ArrowButton href={cafe.instagram} dark>
              Follow on Instagram
            </ArrowButton>
          </div>
        </div>
        {['bg', 'beans-tl', 'beans-br', 'cup-iced', 'jar'].map((n) => (
          <img key={n} className={`cta-pic cta-${n}`} src={`/photos/cta-${n}.webp`} alt="" loading="lazy" decoding="async" />
        ))}
      </section>

      <footer className="footer">
        <div className="footer-wrapper">
          <div className="cv-container footer-top">
            <div className="footer-left">
              <p className="footer-h5">{cafe.name}</p>
              <a className="footer-phone" href={tel}>
                {cafe.phone}
              </a>
              <address className="footer-para">
                {cafe.address.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
              <ArrowButton href={whatsappLink()}>Message on WhatsApp</ArrowButton>
            </div>
            <div className="footer-right">
              <nav className="footer-list slide-all" aria-label="Pages">
                {pages.map(([to, label], i) => (
                  <Link key={to} to={to} className="footer-link" aria-current={path === to ? 'page' : undefined}>
                    0{i + 1} / {label}
                    <ArrowRight />
                  </Link>
                ))}
              </nav>
              <div className="footer-list slide-all">
                {outLinks.map(([label, href], i) => (
                  <a key={label} className="footer-link" href={href} target="_blank" rel="noreferrer">
                    0{pages.length + i + 1} / {label}
                    <ArrowRight />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-middle" aria-hidden="true">
            <div className="cv-container footer-big">
              <BigWord text="K . C . H" />
            </div>
          </div>

          <div className="cv-container footer-bottom">
            <p>
              © {new Date().getFullYear()} by {cafe.name}. Site by <span className="footer-credit">{cafe.credit}</span>
            </p>
            <a className="footer-top-link" href="#top" onClick={backToTop}>
              Back to top
            </a>
          </div>
        </div>
        <Img photo={photos.texture} className="footer-bg" />
      </footer>
    </div>
  )
}

export function Page({ path, children }) {
  return (
    <>
      <Nav path={path} />
      <main>{children}</main>
      <Closing path={path} />
    </>
  )
}
