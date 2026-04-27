import { Link } from 'react-router-dom'
import './PreFooterCta.css'

function IconCart() {
  return (
    <svg className="pre-footer-cta__icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"
      />
    </svg>
  )
}

function IconPhone() {
  return (
    <svg className="pre-footer-cta__icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
      />
    </svg>
  )
}

/** Bloc d’appel à l’action, hors de la balise « footer » — juste au-dessus du pied de page. */
export default function PreFooterCta() {
  return (
    <section className="pre-footer-cta" aria-labelledby="pre-footer-cta-heading">
      <div className="pre-footer-cta__bg" aria-hidden="true" />
      <div className="pre-footer-cta__overlay" aria-hidden="true" />
      <div className="pre-footer-cta__inner">
        <div className="pre-footer-cta__text">
          <h2 id="pre-footer-cta-heading" className="pre-footer-cta__title">
            Prêt à découvrir nos vins ?
          </h2>
          <p className="pre-footer-cta__lead">
            Contactez-nous dès maintenant et vivons ensemble cette passion.
          </p>
        </div>
        <div className="pre-footer-cta__actions">
          <Link to="/produits" className="pre-footer-cta__btn pre-footer-cta__btn--primary">
            <IconCart />
            Commander maintenant
          </Link>
          <Link to="/contact" className="pre-footer-cta__btn pre-footer-cta__btn--outline">
            <IconPhone />
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  )
}
