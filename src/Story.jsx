import { photos, story } from './content'
import { Page, Img, Gallery } from './ui'

export default function Story() {
  const [hills, house] = story.tiles
  return (
    <Page path="/story">
      <section className="page-head">
        <h1 className="page-title">
          The Highland
          {' '}<br />
          Coffee Ritual
        </h1>
        <p className="page-intro">{story.intro}</p>
      </section>

      <section className="duo">
        <h2 className="h2">The Hills & The House</h2>
        <div className="duo-row">
          <div className="duo-card duo-milk pan-from-left-far">
            <h3>{hills.name}</h3>
            <p>{hills.text}</p>
          </div>
          <figure className="duo-photo pan-from-left">
            <Img photo={photos.barista} />
          </figure>
          <div className="duo-card duo-yellow pan-from-right">
            <h3>{house.name}</h3>
            <p>{house.text}</p>
          </div>
          <figure className="duo-photo pan-from-right-far">
            <Img photo={photos.chess} />
          </figure>
        </div>
      </section>

      <div className="story-gallery">
        <h2 className="h2">Gallery</h2>
      </div>
      <Gallery />
    </Page>
  )
}
