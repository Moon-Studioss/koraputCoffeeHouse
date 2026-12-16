import { useEffect, useRef, useState } from 'react'
import { photos } from './content'
import { Img } from './ui'
import { useAppMeta, useOrders } from './orders'
import './order.css'

// The counter tablet: paid orders arrive here, staff move them along, the customer's phone follows.

const COLUMNS = [
  ['new', 'New orders', 'Start brewing'],
  ['brewing', 'On the bar', 'Mark ready'],
  ['ready', 'Ready for pickup', 'Picked up'],
]
const NEXT = { new: 'brewing', brewing: 'ready', ready: 'done' }

let audio
function ding() {
  audio ??= new AudioContext()
  const t = audio.currentTime
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.frequency.setValueAtTime(1046, t)
  osc.frequency.setValueAtTime(784, t + 0.12)
  gain.gain.setValueAtTime(0.25, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7)
  osc.connect(gain).connect(audio.destination)
  osc.start(t)
  osc.stop(t + 0.7)
}

const ago = (at) => {
  const m = Math.floor((Date.now() - at) / 60000)
  return m < 1 ? 'Just now' : `${m} min ago`
}

export default function Counter() {
  useAppMeta('Counter, Koraput Coffee House')
  const [orders, save] = useOrders()
  const [sound, setSound] = useState(false)
  const [, tick] = useState(0)
  const known = useRef(new Set(orders.map((o) => o.id)))

  // Refresh the "x min ago" labels.
  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 30000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const fresh = orders.some((o) => !known.current.has(o.id))
    orders.forEach((o) => known.current.add(o.id))
    if (fresh && sound) ding()
  }, [orders, sound])

  const advance = (id) => save(orders.map((o) => (o.id === id ? { ...o, status: NEXT[o.status] } : o)))
  const open = orders.filter((o) => o.status !== 'done').length

  return (
    <div className="c-page">
      <header className="c-head">
        <Img photo={photos.logo} eager fallback={<span className="logo-ph">KCH</span>} />
        <h1>Counter</h1>
        <span className="c-open">{open} open</span>
        <button
          aria-pressed={sound}
          onClick={() => {
            if (!sound) ding() // browsers only allow sound after a tap, so this tap also unlocks it
            setSound(!sound)
          }}
        >
          {sound ? 'Sound on' : 'Sound off'}
        </button>
        <button onClick={() => save([])}>Reset demo</button>
      </header>

      <div className="c-board">
        {COLUMNS.map(([status, title, action]) => {
          const list = orders.filter((o) => o.status === status)
          return (
            <section className="c-col" key={status} aria-label={title}>
              <h2>
                {title} <span>{list.length}</span>
              </h2>
              {list.length === 0 ? (
                <p className="c-empty">
                  {status === 'new' ? (
                    <>
                      No new orders.{' '}
                      <a href="/order" target="_blank" rel="noreferrer">
                        Place one from the order page
                      </a>
                      .
                    </>
                  ) : (
                    'Nothing here right now.'
                  )}
                </p>
              ) : (
                <ul>
                  {list.map((o) => (
                    <li className="c-ticket" key={o.id}>
                      <div className="c-ticket-top">
                        <span className="c-token">#{o.token}</span>
                        <span className="c-ago">{ago(o.at)}</span>
                      </div>
                      <p className="c-name">{o.name}</p>
                      <ul className="c-items">
                        {o.items.map((l) => (
                          <li key={l.key}>
                            <b>{l.qty}×</b> {l.name}
                            {l.detail && <small> {l.detail}</small>}
                          </li>
                        ))}
                      </ul>
                      <p className="c-paid">
                        Paid ₹{o.total} by {o.method}
                      </p>
                      <button className="c-btn" onClick={() => advance(o.id)}>
                        {action}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
