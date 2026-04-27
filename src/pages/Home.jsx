import { Link } from 'react-router-dom'
import { media } from '../data/media'
import couvertureImage from '../images/couverture.JPG'
import Seo from '../components/Seo'
import '../styles/page.css'
import './Home.css'

function ValueIcon({ kind }) {
  if (kind === 'quality') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2l2.38 4.82L20 7.64l-4 3.9.94 5.46L12 14.77 7.06 17l.94-5.46-4-3.9 5.62-.82L12 2z"
        />
      </svg>
    )
  }
  if (kind === 'tradition') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M7 3h10v3a5 5 0 01-2 4v2.17l3.71 3.7A1 1 0 0118 17.59V20H6v-2.41a1 1 0 01.29-.7L10 13.17V11a5 5 0 01-3-4V3zm2 2v2a3 3 0 006 0V5H9z"
        />
      </svg>
    )
  }
  if (kind === 'distribution') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M3 6h11v8H3V6zm12 2h3l3 3v3h-6V8zM7 19a2 2 0 110-4 2 2 0 010 4zm10 0a2 2 0 110-4 2 2 0 010 4z"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 100 20 10 10 0 000-20zm7.3 8H15a15.5 15.5 0 00-1.2-4.3A8.03 8.03 0 0119.3 10zM12 4.06c.72 1.05 1.3 2.53 1.63 4.19h-3.26C10.7 6.59 11.28 5.11 12 4.06zM4.7 14H9c.13 1.44.48 2.81 1 4.03A8.03 8.03 0 014.7 14zM4.7 10a8.03 8.03 0 015.3-4.03A15.23 15.23 0 009 10H4.7zm7.3 9.94c-.72-1.05-1.3-2.53-1.63-4.19h3.26c-.33 1.66-.91 3.14-1.63 4.19zM14 14h5.3a8.03 8.03 0 01-5.3 4.03c.52-1.22.87-2.59 1-4.03z"
      />
    </svg>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        title="Accueil"
        description="Maison de vin au Cameroun : SOCAVIN produit et distribue dix cuvées d’exception pour la grande distribution, les professionnels et les amateurs. Bafoussam, Ouest (CEMAC)."
      />
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <img
            src={media.hero}
            alt="Bouteilles de vin en cave — ambiance de dégustation"
            className="hero__bg-img"
            width={1920}
            height={1080}
            fetchPriority="high"
          />
        </div>
        <div className="hero__content page__inner">
          <h1 className="hero__title">L’art du vin, du vignoble à votre table</h1>
          <p className="hero__lead">
            SOCAVIN sélectionne, produit et distribue dix références d’exception
            pour les professionnels et les amateurs exigeants.
          </p>
          <div className="hero__actions">
            <Link to="/produits" className="btn btn--primary">
              Découvrir nos cuvées
            </Link>
            <Link to="/contact" className="btn btn--ghost">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      <div className="page">
        <div className="page__inner">
          <section className="section home-intro">
            <div className="home-intro__grid">
              <div>
                <p className="page__eyebrow">Notre mission</p>
                <h2 className="page__title">Excellence et traçabilité</h2>
                <p className="page__lead" style={{ textAlign: 'left', margin: 0 }}>
                  De la vigne à la bouteille, nous maîtrisons chaque étape pour
                  garantir des vins authentiques, équilibrés et respectueux du terroir.
                </p>
              </div>
              <figure className="home-intro__figure">
                <img
                  src={media.introVineyard}
                  alt="Rangées de vignes au coucher du soleil"
                  width={900}
                  height={600}
                  loading="lazy"
                />
              </figure>
              <ul className="home-stats">
                <li>
                  <strong>10</strong>
                  <span>produits phares</span>
                </li>
                <li>
                  <strong>CM</strong>
                  <span>terroirs camerounais</span>
                </li>
                <li>
                  <strong>100%</strong>
                  <span>engagement qualité</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="section">
            <h2 className="page__title" style={{ textAlign: 'center' }}>
              Pourquoi SOCAVIN ?
            </h2>
            <div className="card-grid home-features">
              <article className="card card--media">
                <div className="card__media">
                  <img
                    src={media.featureProduction}
                    alt="Chai et fûts de chêne"
                    width={800}
                    height={520}
                    loading="lazy"
                  />
                </div>
                <div className="card__body">
                  <span className="card__badge">Production</span>
                  <h3 className="card__title">Savoir-faire maîtrisé</h3>
                  <p>
                    Vinification soignée, respect des cycles naturels et contrôles
                    réguliers en cave.
                  </p>
                </div>
              </article>
              <article className="card card--media">
                <div className="card__media">
                  <img
                    src={couvertureImage}
                    alt="Bouteilles SOCAVIN en présentation"
                    width={800}
                    height={520}
                    loading="lazy"
                  />
                </div>
                <div className="card__body">
                  <span className="card__badge">Distribution</span>
                  <h3 className="card__title">Réseau fiable</h3>
                  <p>
                    Livraisons adaptées aux cavistes, restaurants et distributeurs,
                    partout en France.
                  </p>
                </div>
              </article>
              <article className="card card--media">
                <div className="card__media">
                  <img
                    src={media.featureService}
                    alt="Conseil, dégustation et accompagnement autour du vin"
                    width={800}
                    height={520}
                    loading="lazy"
                  />
                </div>
                <div className="card__body">
                  <span className="card__badge">Service</span>
                  <h3 className="card__title">Accompagnement</h3>
                  <p>
                    Conseils, cartes des vins et formations pour valoriser votre
                    sélection.
                  </p>
                </div>
              </article>
            </div>
          </section>

          <section className="section home-values" aria-labelledby="home-values-title">
            <div className="home-values__intro">
              <p className="page__eyebrow">Nos valeurs</p>
              <h2 id="home-values-title" className="page__title">
                Ce qui guide SOCAVIN
              </h2>
            </div>

            <div className="home-values__grid">
              <article className="home-values__item">
                <span className="home-values__icon" aria-hidden="true">
                  <ValueIcon kind="quality" />
                </span>
                <h3>Qualité & authenticité</h3>
                <p>
                  Nous sélectionnons les meilleures références pour proposer des vins
                  authentiques et constants.
                </p>
              </article>
              <article className="home-values__item">
                <span className="home-values__icon" aria-hidden="true">
                  <ValueIcon kind="tradition" />
                </span>
                <h3>Savoir-faire traditionnel</h3>
                <p>
                  Nos méthodes respectent les gestes du vin afin de préserver le goût
                  et la typicité de chaque bouteille.
                </p>
              </article>
              <article className="home-values__item">
                <span className="home-values__icon" aria-hidden="true">
                  <ValueIcon kind="distribution" />
                </span>
                <h3>Distribution fiable</h3>
                <p>
                  Un réseau logistique réactif pour livrer nos partenaires dans les
                  délais et avec un haut niveau de service.
                </p>
              </article>
              <article className="home-values__item">
                <span className="home-values__icon" aria-hidden="true">
                  <ValueIcon kind="international" />
                </span>
                <h3>Ouverture internationale</h3>
                <p>
                  Nous développons nos vins avec une vision tournée vers les marchés
                  africains et les opportunités à l’international.
                </p>
              </article>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
