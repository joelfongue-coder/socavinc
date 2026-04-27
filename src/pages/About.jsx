import Seo from '../components/Seo'
import '../styles/page.css'
import './About.css'

export default function About() {
  return (
    <div className="page about-page">
      <Seo
        title="À propos de SOCAVIN"
        description="Histoire, vision et engagement qualité de SOCAVIN : maison de vin orientée terroir, partage et excellence pour les marchés africains et la zone CEMAC."
      />
      <div className="page__inner">
        <header className="page__hero about-hero">
          <figure className="about-hero__media">
            <img
              src="/assets/about-socavin-site.png"
              alt="Bâtiment SOCAVIN au Cameroun"
              width={1000}
              height={560}
              loading="lazy"
            />
          </figure>
          <div className="about-hero__text">
            <p className="page__eyebrow">Notre histoire</p>
            <h1 className="page__title">À propos de SOCAVIN</h1>
            <p className="page__lead" style={{ marginLeft: 0, marginRight: 0 }}>
              SOCAVIN SARL est une entreprise agro-alimentaire camerounaise, créée en
              2021 par sa promotrice. Elle est dédiée à la production et à la
              distribution de vins de qualité, au service des professionnels et des
              amateurs de belles bouteilles.
            </p>
          </div>
        </header>

        <div className="about-content">
          <section className="about-section">
            <h2 className="about-section__title">Notre vision</h2>
            <p>
              Nous croyons que le vin est un lien entre le terroir, le savoir-faire
              humain et le plaisir partagé. Notre ambition est de rendre accessibles
              des cuvées exigeantes, tout en garantissant une chaîne d’approvisionnement
              transparente et responsable.
            </p>
          </section>

          <section className="about-section">
            <h2 className="about-section__title">Nos engagements</h2>
            <ul className="about-values">
              <li>Respect des normes et réglementations régissant le secteur du vin.</li>
              <li>Traçabilité des lots et information claire sur l’origine et le millésime.</li>
              <li>Relation de confiance avec nos distributeurs et points de vente.</li>
            </ul>
          </section>

          <section className="about-section about-quote">
            <blockquote>
              « Le bon vin est celui qu’on partage : nous le sélectionnons avec la même
              exigence que nous mettons à le livrer. »
            </blockquote>
            <cite>— L’équipe SOCAVIN</cite>
          </section>
        </div>
      </div>
    </div>
  )
}
