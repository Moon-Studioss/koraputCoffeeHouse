import { cafe, photos } from './content'
import { Page, Img, whatsappLink } from './ui'

// No backend: the form writes the message and opens WhatsApp with it, ready to send.
function onSend(e) {
  e.preventDefault()
  const f = new FormData(e.currentTarget)
  const phone = f.get('phone').trim()
  const text = `Hi, I'm ${f.get('name').trim()}${phone ? ` (${phone})` : ''}.\n\n${f.get('message').trim()}`
  open(whatsappLink(text), '_blank', 'noopener')
}

export default function Visit() {
  return (
    <Page path="/visit">
      <section className="page-head">
        <h1 className="page-title">Come Say Hello</h1>
        <p className="page-intro">
          Find us on Semiliguda main road, opposite Lemon Castle. Come for a coffee, stay for a game of chess.
        </p>
      </section>
      <Img photo={photos.counter} className="band" eager />

      <section className="location">
        <div>
          <h2 className="h2">Location</h2>
          <address>
            {cafe.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <a className="text-link" href={cafe.maps} target="_blank" rel="noreferrer">
            Get directions
          </a>
        </div>
        <iframe className="map" title={`Map showing ${cafe.name}`} src={cafe.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>

      <section className="panel hours">
        <h2 className="h2">Opening Hours</h2>
        <dl>
          {cafe.hours.map(([d, t]) => (
            <div key={d}>
              <dt>{d}</dt>
              <dd>{t}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="panel touch">
        <h2 className="h2">Get in Touch</h2>
        <p>For table bookings, group orders, or just to say hello. Your message opens in WhatsApp, ready to send.</p>
        <form className="touch-form" onSubmit={onSend}>
          <label>
            Name *
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" autoComplete="tel" />
          </label>
          <label className="wide">
            Message *
            <textarea name="message" required rows={3} />
          </label>
          <button className="btn" type="submit">
            Send on WhatsApp
          </button>
        </form>
      </section>
    </Page>
  )
}
