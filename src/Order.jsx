import { useEffect, useRef, useState } from 'react'
import { flavours, menu, photos } from './content'
import { Img, lenis } from './ui'
import { addLine, changeQty, lineKey, nextToken, totals } from './cart'
import { useAppMeta, useOrders, useSession } from './orders'
import './order.css'

// The QR-only order page: browse, cart, name for the cup, (simulated) payment, then a live pickup token.

const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-')
const singular = (s) => s.replace(/s$/, '')
const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

// No Close button: a tap on the dimmed backdrop, or Esc, closes it.
function Sheet({ open, onClose, label, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    // Clicking the dimmed backdrop lands on the dialog itself; the body inside fills it otherwise.
    <dialog ref={ref} className="sheet" aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} data-lenis-prevent>
      {children}
    </dialog>
  )
}

function Stepper({ qty, label, onChange }) {
  return (
    <div className="o-step" role="group" aria-label={`${label}, ${qty} in your order`}>
      <button onClick={() => onChange(-1)} aria-label={`Remove one ${label}`}>
        −
      </button>
      <span>{qty}</span>
      <button onClick={(e) => onChange(1, e.currentTarget)} aria-label={`Add one more ${label}`}>
        +
      </button>
    </div>
  )
}

function Choice({ group, label, checked, onChange }) {
  return (
    <label className="o-choice">
      <input type="radio" name={group} checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  )
}

function Options({ item, cat, onAdd }) {
  const options = item.name.includes(' / ') ? item.name.split(' / ') : null
  const [option, setOption] = useState(options?.[0])
  const [flavour, setFlavour] = useState('')
  const unit = item.price + (flavour ? flavours.price : 0)
  return (
    <div className="sheet-body">
      <h2 className="o-sheet-title">{options ? singular(cat.name) : item.name}</h2>
      {options && (
        <fieldset className="o-choices">
          <legend>Pick one</legend>
          {options.map((o) => (
            <Choice key={o} group="option" label={o} checked={option === o} onChange={() => setOption(o)} />
          ))}
        </fieldset>
      )}
      {cat.flavours && (
        <fieldset className="o-choices">
          <legend>Add a flavour, ₹{flavours.price}</legend>
          <Choice group="flavour" label="No flavour" checked={!flavour} onChange={() => setFlavour('')} />
          {flavours.names.map((f) => (
            <Choice key={f} group="flavour" label={f} checked={flavour === f} onChange={() => setFlavour(f)} />
          ))}
        </fieldset>
      )}
      <button
        className="o-btn"
        onClick={(e) =>
          onAdd({
            key: lineKey(item.name, option, flavour),
            item: item.name,
            name: option ? `${option} ${singular(cat.name)}` : item.name,
            detail: flavour && `with ${flavour}`,
            unit,
          }, e.currentTarget)
        }
      >
        Add for ₹{unit}
      </button>
    </div>
  )
}

function Category({ cat, cart, add, change, choose }) {
  return (
    <section className="o-cat" id={slug(cat.name)}>
      <h2>{cat.name}</h2>
      {cat.desc && <p>{cat.desc}</p>}
      <ul>
        {cat.items.map((item) => {
          const simple = !cat.flavours && !item.name.includes(' / ')
          const key = lineKey(item.name)
          const inCart = cart.filter((l) => l.item === item.name).reduce((n, l) => n + l.qty, 0)
          return (
            <li className="o-item" key={item.name}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.price ? `₹${item.price}` : 'Ask at the counter'}</p>
              </div>
              {!item.price ? null : simple && inCart ? (
                <Stepper qty={inCart} label={item.name} onChange={(by, el) => change(key, by, el)} />
              ) : (
                <button
                  className="o-add"
                  aria-label={`Add ${item.name}`}
                  onClick={(e) => (simple ? add({ key, item: item.name, name: item.name, unit: item.price }, e.currentTarget) : choose({ item, cat }))}
                >
                  Add{inCart > 0 && <span className="o-badge">{inCart}</span>}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Cart({ cart, sum, change, name, setName, onNext }) {
  return (
    <div className="sheet-body o-cart">
      <div className="o-receipt">
        <h2>Your Order</h2>
        <ul>
          {cart.map((l) => (
            <li key={l.key}>
              <Stepper qty={l.qty} label={l.name} onChange={(by) => change(l.key, by)} />
              <span className="o-line">
                {l.name}
                {l.detail && <small>{l.detail}</small>}
              </span>
              <span>₹{l.unit * l.qty}</span>
            </li>
          ))}
        </ul>
        <p className="o-total">
          <span>Total</span>
          <span>₹{sum}</span>
        </p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onNext()
        }}
      >
        <div className="o-cup-row">
          <div className="o-cup" aria-hidden="true">
            <svg viewBox="0 0 100 132">
              <ellipse cx="50" cy="129.5" rx="31" ry="2.5" fill="#482820" opacity=".15" />
              <path d="M10 26 L19 127 Q50 130 81 127 L90 26 Z" fill="#fff7e8" stroke="#482820" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M17 32 L24 120" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
              <path d="M14.1 72 Q50 75 85.9 72 L83 104 Q50 107 17 104 Z" fill="#febd02" stroke="#482820" strokeWidth="1.5" strokeLinejoin="round" />
              <text x="50" y="92.5" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="9" fontWeight="700" letterSpacing="1" fill="#482820">
                K · C · H
              </text>
              <path d="M14 16 C16 8 22 5 32 5 H68 C78 5 84 8 86 16 Z" fill="#5b3228" />
              <rect x="58" y="8.5" width="16" height="3" rx="1.5" fill="#482820" />
              <rect x="6" y="15" width="88" height="11" rx="5.5" fill="#482820" />
            </svg>
            {/* the name, written on the cup by hand; longer names shrink to stay above the sleeve */}
            <i className={name ? '' : 'is-empty'} style={{ fontSize: name ? Math.min(20, Math.max(13, 26 - name.length)) : 17 }}>
              {name || 'Your name'}
            </i>
          </div>
          <label className="o-field">
            Name for the cup
            <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={14} autoComplete="given-name" />
            <small>We call it out when your order is ready.</small>
          </label>
        </div>
        <button className="o-btn" type="submit">
          Continue to pay ₹{sum}
        </button>
      </form>
    </div>
  )
}

function Pay({ sum, onBack, onPaid }) {
  const [method, setMethod] = useState('UPI')
  const [busy, setBusy] = useState(false)
  const pay = () => {
    setBusy(true)
    setTimeout(() => onPaid(method), 1400)
  }
  return (
    <div className="sheet-body">
      <button className="o-close" onClick={onBack} disabled={busy}>
        Back
      </button>
      <h2 className="o-sheet-title">Pay ₹{sum}</h2>
      <fieldset className="o-methods" disabled={busy}>
        <legend className="sr-only">Payment method</legend>
        {[
          ['UPI', 'GPay, PhonePe, Paytm or any UPI app'],
          ['Card', 'Debit or credit card'],
        ].map(([m, sub]) => (
          <label key={m} className="o-method">
            <input type="radio" name="method" checked={method === m} onChange={() => setMethod(m)} />
            <span>
              <strong>{m}</strong>
              <small>{sub}</small>
            </span>
          </label>
        ))}
      </fieldset>
      <p className="o-note">Demo: no money is taken. The live version takes payment through Razorpay.</p>
      <button className="o-btn" onClick={pay} disabled={busy}>
        {busy ? 'Confirming payment…' : `Pay ₹${sum} by ${method}`}
      </button>
    </div>
  )
}

const STEPS = [
  ['new', 'Received'],
  ['brewing', 'Brewing'],
  ['ready', 'Ready'],
]
const SAY = {
  new: 'Got it. You’re in the queue.',
  brewing: 'On the bar now.',
  ready: 'Ready. Come grab it!',
  done: 'Enjoy your coffee.',
}

function Ticket({ order, onNew }) {
  const at = order.status === 'done' ? STEPS.length : STEPS.findIndex(([s]) => s === order.status)
  useEffect(() => {
    if (order.status === 'ready') navigator.vibrate?.([200, 100, 200])
  }, [order.status])
  return (
    <section className={`o-ticket${order.status === 'ready' ? ' is-ready' : ''}`}>
      <span className="o-sticker o-paid" aria-hidden="true">
        Paid
      </span>
      <p className="o-ticket-label">Order number</p>
      <p className="o-token">#{order.token}</p>
      <h1 className="o-say" aria-live="polite">
        {SAY[order.status]}
      </h1>
      <ol className="o-steps">
        {STEPS.map(([s, label], i) => (
          <li key={s} className={i < at ? 'is-done' : i === at ? 'is-now' : ''}>
            {label}
          </li>
        ))}
      </ol>
      <p className="o-callout">We’ll call out “{order.name}” at the counter.</p>
      <ul className="o-summary">
        {order.items.map((l) => (
          <li key={l.key}>
            <span>
              {l.qty} × {l.name}
              {l.detail && `, ${l.detail}`}
            </span>
            <span>₹{l.qty * l.unit}</span>
          </li>
        ))}
        <li className="o-summary-total">
          <span>Paid by {order.method}</span>
          <span>₹{order.total}</span>
        </li>
      </ul>
      <button className="o-btn o-btn-line" onClick={onNew}>
        Order something else
      </button>
    </section>
  )
}

export default function Order() {
  useAppMeta('Order ahead, Koraput Coffee House')
  const [orders, saveOrders] = useOrders()
  const [cart, setCart] = useSession('kch-cart', [])
  const [myId, setMyId] = useSession('kch-my-order', null)
  const [name, setName] = useSession('kch-name', '')
  const [pick, setPick] = useState(null) // the item whose options sheet is open
  const [step, setStep] = useState(null) // null, 'cart' or 'pay'
  const { count, sum } = totals(cart)
  const mine = orders.find((o) => o.id === myId)
  const [active, setActive] = useState(slug(menu[0].name)) // the menu section on screen, lit up in the chips
  const chips = useRef(null)

  useEffect(() => {
    if (mine) return
    // the last section whose top has slid under the sticky header and chips (136px), else the first;
    // at the very bottom the last one, which is too short to ever reach the top
    const cats = [...document.querySelectorAll('.o-cat')]
    const spy = () => {
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      setActive((end ? cats.at(-1) : cats.findLast((el) => el.getBoundingClientRect().top < 150) ?? cats[0]).id)
    }
    addEventListener('scroll', spy, { passive: true })
    return () => removeEventListener('scroll', spy)
  }, [mine])

  useEffect(() => {
    const chip = chips.current?.querySelector(`[data-id="${active}"]`)
    chip?.parentElement.scrollTo({ left: chip.offsetLeft - 16, behavior: 'smooth' })
  }, [active])

  useEffect(() => {
    if (pick || step) lenis?.stop()
    else lenis?.start()
  }, [pick, step])

  const cup = useRef(null)
  const [beans, setBeans] = useState([]) // beans in the air, each on its way from a tapped button to the cup
  const [landed, setLanded] = useState(0) // bumped when a bean lands, to replay the cup's wobble

  // A bean hops off the tapped button and falls into the cup (the arc is in .o-fly).
  const drop = (from) => {
    if (!from || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const a = from.getBoundingClientRect()
    const c = cup.current // offsetLeft/Top skip its slide-in translate: where the cup ends up, even on the first add
    const x = a.left + a.width / 2
    const y = a.top + a.height / 2
    setBeans((b) => [...b, { id: Math.random(), x, y, dx: c.offsetLeft + 36 - x, dy: c.offsetTop + 31 - y }])
  }
  const add = (line, from) => {
    setCart((c) => addLine(c, line))
    drop(from)
  }
  const change = (key, by, from) => {
    const next = changeQty(cart, key, by)
    setCart(next)
    if (!next.length) setStep(null)
    if (by > 0) drop(from)
  }
  const jump = (id) => {
    setActive(id)
    const el = document.getElementById(id)
    lenis ? lenis.scrollTo(el) : el.scrollIntoView({ behavior: 'smooth' }) // both honour .o-cat's scroll-margin-top
  }
  const place = (method) => {
    const order = { id: Date.now().toString(36), token: nextToken(orders), name: name.trim(), method, items: cart, total: sum, status: 'new', at: Date.now() }
    saveOrders([...orders, order])
    setMyId(order.id)
    setCart([])
    setStep(null)
    scrollTo(0, 0)
  }

  return (
    <div className="o-page">
      <header className="o-head">
        <Img photo={photos.logo} eager fallback={<span className="logo-ph">KCH</span>} />
        <span className="o-head-title">Koraput Coffee House</span>
        <a className="o-demo" href="/order/counter" target="_blank" rel="noreferrer">
          Counter view
        </a>
      </header>

      {mine ? (
        <Ticket order={mine} onNew={() => setMyId(null)} />
      ) : (
        <>
          <section className="o-hero">
            <p className="o-hello">
              {greeting()}
              {name.trim() && `, ${name.trim()}`}. Welcome in.
            </p>
            <h1>Brewed for&nbsp;you, by&nbsp;name.</h1>
            <p>Take your time choosing. We brew every cup fresh, write your name on it, and call you the moment it’s ready.</p>
          </section>

          <nav className="o-chips" aria-label="Menu sections" ref={chips}>
            {menu.map((c) => (
              <button key={c.name} data-id={slug(c.name)} aria-current={active === slug(c.name) || undefined} onClick={() => jump(slug(c.name))}>
                {c.name}
              </button>
            ))}
          </nav>

          {menu.map((c) => (
            <Category key={c.name} cat={c} cart={cart} add={add} change={change} choose={setPick} />
          ))}

          <button
            ref={cup}
            className={`o-cupbtn${count ? '' : ' is-empty'}`}
            onClick={() => setStep('cart')}
            aria-label={`View order: ${count} item${count === 1 ? '' : 's'}, ₹${sum}`}
          >
            <span className="o-cupbtn-art" key={landed}>
              <svg viewBox="0 0 80 84" aria-hidden="true">
                <defs>
                  <linearGradient id="kc-body" x1="0" x2="1">
                    <stop offset="0" stopColor="#7a4a3a" />
                    <stop offset=".35" stopColor="#4f2c23" />
                    <stop offset="1" stopColor="#23110c" />
                  </linearGradient>
                  <linearGradient id="kc-saucer" y1="0" y2="1" x2="0">
                    <stop offset="0" stopColor="#fffaf0" />
                    <stop offset="1" stopColor="#e6d5b8" />
                  </linearGradient>
                  <radialGradient id="kc-crema" cx=".45" cy=".4" r=".65">
                    <stop offset="0" stopColor="#e0a86c" />
                    <stop offset=".55" stopColor="#a8642f" />
                    <stop offset="1" stopColor="#4a2412" />
                  </radialGradient>
                  <radialGradient id="kc-shadow">
                    <stop offset="0" stopColor="#482820" stopOpacity=".35" />
                    <stop offset="1" stopColor="#482820" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <path className="o-steam" d="M31 22 C27 16 35 12 31 4" />
                <path className="o-steam" d="M42 24 C38 17 46 13 42 5" />
                <ellipse cx="38" cy="78" rx="38" ry="6" fill="url(#kc-shadow)" />
                <ellipse cx="38" cy="75.5" rx="36" ry="7.5" fill="#d6c2a0" />
                <ellipse cx="38" cy="74" rx="36" ry="7" fill="url(#kc-saucer)" stroke="#48282040" strokeWidth=".8" />
                <ellipse cx="37" cy="73.6" rx="21" ry="4" fill="#e2d0b1" />
                <path d="M60 40 C74 36 76 54 57 58" fill="none" stroke="#3a1f18" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M62 42.5 C70 41 71 51 60 54" fill="none" stroke="#7a4a3a" strokeWidth="1" strokeLinecap="round" opacity=".7" />
                <path d="M10 32 A26 6.5 0 0 0 62 32 C62 52 56 67 47 71 Q36 73 25 71 C16 67 10 52 10 32 Z" fill="url(#kc-body)" />
                <path d="M15 39 C15 52 18 62 23 67" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".18" />
                <ellipse cx="36" cy="32" rx="26" ry="6.5" fill="#f3e6cf" />
                <ellipse cx="36" cy="33.2" rx="23" ry="5.2" fill="url(#kc-crema)" />
                <path d="M36 35.8 C31 33.2 31.5 30.7 34 31 C35 31.1 35.7 31.7 36 32.3 C36.3 31.7 37 31.1 38 31 C40.5 30.7 41 33.2 36 35.8 Z" fill="#fbf0dc" opacity=".92" />
                <ellipse className="o-ripple" cx="36" cy="33.2" rx="9" ry="2" fill="none" stroke="#fbf0dc" strokeWidth=".9" />
                <ellipse cx="36" cy="32" rx="26" ry="6.5" fill="none" stroke="#febd02" strokeWidth="1.3" />
                <text x="36" y="55" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize={sum < 10000 ? 10.5 : 8.5} fontWeight="700" fill="#f9eedc">
                  ₹{sum}
                </text>
              </svg>
              <span className="o-cupbtn-n">{count}</span>
            </span>
          </button>

          {beans.map((b) => (
            <span
              key={b.id}
              className="o-fly"
              style={{ left: b.x, top: b.y, '--dx': `${b.dx}px`, '--dy': `${b.dy}px` }}
              onAnimationEnd={(e) => {
                if (e.target !== e.currentTarget) return // the inner fall ends at the same moment
                setBeans((all) => all.filter((o) => o !== b))
                setLanded((n) => n + 1)
              }}
            >
              <svg viewBox="0 0 20 26" width="18" height="23" aria-hidden="true">
                <ellipse cx="10" cy="13" rx="8.5" ry="11.5" fill="#6b3b2a" stroke="#3a1f18" strokeWidth="1" />
                <path d="M10.5 2.5 C6 8.5 14 17.5 9.5 23.5" fill="none" stroke="#2e1813" strokeWidth="1.8" strokeLinecap="round" />
                <ellipse cx="6.2" cy="8.5" rx="1.6" ry="3.4" fill="#fff" opacity=".22" />
              </svg>
            </span>
          ))}
        </>
      )}

      <Sheet open={!!pick} onClose={() => setPick(null)} label="Choose options">
        {pick && (
          <Options
            key={pick.item.name}
            {...pick}
            onAdd={(line, from) => {
              add(line, from)
              setPick(null)
            }}
          />
        )}
      </Sheet>

      <Sheet open={!!step} onClose={() => setStep(null)} label="Your order">
        {step === 'cart' && (
          <Cart cart={cart} sum={sum} change={change} name={name} setName={setName} onNext={() => setStep('pay')} />
        )}
        {step === 'pay' && <Pay sum={sum} onBack={() => setStep('cart')} onPaid={place} />}
      </Sheet>
    </div>
  )
}
