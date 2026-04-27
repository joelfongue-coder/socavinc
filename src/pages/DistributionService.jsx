import Seo from '../components/Seo'
import '../styles/page.css'
import './DistributionService.css'

export default function DistributionService() {
  return (
    <div className="page dist-page">
      <Seo
        title="Distribution & service"
        description="Sous-traitance logistique, référent commercial et relation client : SOCAVIN accompagne les professionnels (restaurants, hôtels, GMS) en Afrique centrale et au Cameroun."
      />
      <div className="page__inner">
        <figure className="dist-banner">
          <img
            src="/assets/logistique-distribution-vin.png"
            srcSet="/assets/logistique-distribution-vin.png 1024w, /assets/logistique-distribution-vin@2x.png 2048w"
            sizes="100vw"
            alt="Logistique de distribution de vin"
            width={2048}
            height={1364}
            loading="lazy"
            decoding="async"
          />
        </figure>

        <header className="page__hero">
          <p className="page__eyebrow">Logistique & relation client</p>
          <h1 className="page__title">Distribution & service</h1>
          <p className="page__lead">
            Un partenariat durable avec les professionnels de la filière : réactivité,
            conseil et respect de vos délais.
          </p>
        </header>

        <div className="dist-two-col">
          <section className="dist-block">
            <h2 className="dist-block__title">Distribution</h2>
            <ul className="dist-list">
              <li>
                <strong>Livraison nationale</strong>
                <span>Sur tout le territoire camerounais, avec un planning adapté aux restaurants et cavistes.</span>
              </li>
              <li>
                <strong>Conditionnement</strong>
                <span>Cartons, palettes, étiquetage selon vos exigences.</span>
              </li>
              <li>
                <strong>Disponibilité</strong>
                <span>Stocks suivis en temps réel pour nos dix références.</span>
              </li>
            </ul>
          </section>

          <section className="dist-block dist-block--accent">
            <h2 className="dist-block__title">Service</h2>
            <ul className="dist-list">
              <li>
                <strong>Conseil œnologique</strong>
                <span>Accords mets-vins et sélection pour cartes et événements.</span>
              </li>
              <li>
                <strong>Formation</strong>
                <span>Sensibilisation des équipes à la dégustation et à la vente.</span>
              </li>
              <li>
                <strong>Support</strong>
                <span>Un interlocuteur dédié pour suivre vos commandes et réclamations.</span>
              </li>
            </ul>
          </section>
        </div>

        <section className="section dist-cta">
          <p>
            Vous souhaitez devenir partenaire ou recevoir une grille tarifaire
            professionnelle ? Écrivez-nous depuis la page contact.
          </p>
        </section>
      </div>
    </div>
  )
}
