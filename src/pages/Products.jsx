import { products } from '../data/products'
import Seo from '../components/Seo'
import '../styles/page.css'
import './Products.css'

export default function Products() {
  return (
    <div className="page products-page">
      <Seo
        title="Nos références, catalogue vins"
        description="Catalogue SOCAVIN : vins rouges, blancs, rosés et boissons associées, formats 250 ml à 1 L, gamme CEMAC, identité et traçabilité sur le linéaire."
      />
      <div className="page__inner">
        <header className="page__hero">
          <p className="page__eyebrow">Catalogue</p>
          <h1 className="page__title">Nos références</h1>
          <p className="page__lead">
            Une sélection de vins et boissons pensée pour le marché : formats variés,
            identités distinctes et repères lisibles pour le linéaire.
          </p>
        </header>

        <div className="products-grid">
          {products.map((wine) => (
            <article key={wine.id} className="product-card">
              <div
                className={`product-card__visual ${
                  wine.id === 6
                    ? 'product-card__visual--small'
                    : wine.id === 7 || wine.id === 8 || wine.id === 9
                      ? 'product-card__visual--large'
                      : ''
                }`}
              >
                <img
                  src={wine.image}
                  alt={`Visuel illustratif — ${wine.name}`}
                  width={400}
                  height={500}
                  loading="lazy"
                />
              </div>
              <div className="product-card__body">
                <span className="card__badge">{wine.type}</span>
                <h2 className="card__title">{wine.name}</h2>
                <p className="card__meta">
                  {wine.id === 2
                    ? `${wine.region} · Vin rouge de qualité supérieure · 11,5% vol. · 750 ml`
                    : wine.id === 3
                      ? `${wine.region} · Boisson · 11,5% vol. · 750 ml`
                      : `${wine.region} · ${wine.year}`}
                </p>
                <p>{wine.description}</p>
              </div>
            </article>
          ))}

          <article className="product-card" aria-labelledby="baron-spotlight-heading">
            <div className="product-card__visual">
              <img
                src="/assets/baron-des-roches-1l-cartons.png"
                alt="Visuel illustratif — Baron des Roches (brique 1L)"
                width={400}
                height={500}
                loading="lazy"
              />
            </div>
            <div className="product-card__body">
              <span className="card__badge">Format 1L</span>
              <h2 id="baron-spotlight-heading" className="card__title">
                Baron des Roches
              </h2>
              <p className="card__meta">Cameroun · Brique 1L</p>
              <p>
                Mise en avant du packaging carton : impact visuel en rayon, repères
                clairs (volume, degré) et identité premium cohérente avec la gamme.
              </p>
            </div>
          </article>

          <article className="product-card" aria-labelledby="roi-blanc-heading">
            <div className="product-card__visual product-card__visual--large">
              <img
                src="/assets/1-roi-vin-blanc-250ml.png"
                alt="Visuel illustratif — 1 Roi, vin blanc 250 ml"
                width={400}
                height={500}
                loading="lazy"
              />
            </div>
            <div className="product-card__body">
              <span className="card__badge">Format 250 ml</span>
              <h2 id="roi-blanc-heading" className="card__title">
                1 Roi — Vin blanc
              </h2>
              <p className="card__meta">
                Vin de table · 11,5% vol. · 250 ml · Cameroun
              </p>
              <p>
                Poche souple pratique avec bec verseur : format nomade pour une
                dégustation simple. Le packaging indique un positionnement vin de table
                / vin blanc.
              </p>
            </div>
          </article>

          <article className="product-card" aria-labelledby="roi-rouge-heading">
            <div className="product-card__visual product-card__visual--large">
              <img
                src="/assets/1-roi-vin-rouge-250ml.png"
                alt="Visuel illustratif — 1 Roi, vin rouge 250 ml"
                width={400}
                height={500}
                loading="lazy"
              />
            </div>
            <div className="product-card__body">
              <span className="card__badge">Format 250 ml</span>
              <h2 id="roi-rouge-heading" className="card__title">
                1 Roi — Vin rouge
              </h2>
              <p className="card__meta">
                Vin de table · 11,5% vol. · 250 ml · Cameroun
              </p>
              <p>
                Même famille de format 250 ml que le blanc, avec une identité visuelle
                rouge/or orientée vin rouge. Les mentions packaging rappellent le cadre
                « vin de table ».
              </p>
            </div>
          </article>
        </div>

      </div>
    </div>
  )
}
