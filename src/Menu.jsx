import { menu, photos } from './content'
import { Page, Img } from './ui'

export default function Menu() {
  return (
    <Page path="/menu">
      <section className="page-head">
        <h1 className="page-title">Our Menu</h1>
        <p className="page-intro">
          Coffee, shakes, bakes and bites from our counter on Semiliguda main road. All prices in rupees.
        </p>
      </section>
      <Img photo={photos.seating} className="band" eager />
      <section className="menu-grid" aria-label="Menu">
        {menu.map((c) => (
          <article className="menu-card" key={c.name}>
            <h2>{c.name}</h2>
            {c.desc && <p className="menu-card-desc">{c.desc}</p>}
            <ul>
              {c.items.map((i) => (
                <li key={i.name}>
                  <h3>{i.name}</h3>
                  {i.price && <span className="menu-price">₹{i.price}</span>}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </Page>
  )
}
