import { cafe, photos, favourites, reviews, story } from './content'
import { Page, Img, Link, Gallery } from './ui'

export default function Home() {
  return (
    <Page path="/">
      <section className="hero">
        <h1 className="wordmark">
          Koraput
          <span className="sr-only"> Coffee House</span>
        </h1>
        <p className="hero-side">
          Coffee House,
          {' '}<br />
          {cafe.place}
        </p>
        <div className="strip">
          <figure className="tile reveal">
            <Img photo={photos.heroCup} eager />
          </figure>
          <figure className="tile reveal">
            <Img photo={photos.tiramisu} eager />
          </figure>
          <div className="tile tile-dark reveal">
            <Link to="/menu" className="btn btn-milk">
              Explore Menu
            </Link>
            <address>
              {cafe.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
          </div>
          <figure className="tile reveal">
            <Img photo={photos.storefront} eager />
          </figure>
        </div>
      </section>

      <section className="favourites">
        <div className="favourites-copy">
          <h2 className="h2">
            Brewed
            {' '}<br />
            In The
            {' '}<br />
            Highlands
          </h2>
        </div>
        <div className="favourites-art">
          <Img photo={photos.texture} className="cover" />
          <div className="receipt receipt-flip">
            <h3>House Picks</h3>
            <ul>
              {favourites.map((i) => (
                <li key={i.name}>
                  <span>{i.name}</span>
                  <span>₹{i.price}</span>
                </li>
              ))}
            </ul>
            <Link to="/menu" className="btn">
              Explore Menu
            </Link>
          </div>
          <span className="sticker sticker-warm" aria-hidden="true">
            Warm
          </span>
          <span className="sticker sticker-fresh" aria-hidden="true">
            Fresh
          </span>
        </div>
      </section>

      <section className="teaser">
        <Img photo={photos.interior} className="cover" />
        <div className="teaser-card">
          <h2 className="h2">
            A Highland
            {' '}<br />
            Ritual
          </h2>
          <p>{story.teaser}</p>
          <Link to="/story" className="btn btn-on-yellow">
            Read Our Story
          </Link>
        </div>
      </section>

      <section className="regulars" aria-labelledby="regulars-h">
        <h2 className="h2" id="regulars-h">
          From Our
          {' '}<br />
          Regulars
        </h2>
        <div className="quotes">
          {reviews.map((r, i) => (
            <figure key={i} className={`quote q${i}`}>
              <blockquote>“{r.text}”</blockquote>
              <figcaption>{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Gallery />
    </Page>
  )
}
