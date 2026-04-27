import { useState } from 'react'
import { legal } from '../data/legal'
import Seo from '../components/Seo'
import '../styles/page.css'
import './Contact.css'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setErrorMessage('')

    const formData = new FormData(e.currentTarget)
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
      _subject: 'Nouveau message depuis le site SOCAVIN',
      _template: 'table',
      _captcha: 'false',
    }

    try {
      setSending(true)
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(legal.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('Envoi impossible')
      }

      setSent(true)
      e.currentTarget.reset()
    } catch (error) {
      setErrorMessage(
        `L'envoi du message a échoué. Veuillez réessayer ou écrire directement à ${legal.email}.`,
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="page contact-page">
      <Seo
        title="Contact & localisation Bafoussam"
        description="Contactez SOCAVIN (SOCAVIN SARL) : email, téléphone, horaires et carte à Bafoussam, région de l’Ouest, Cameroun. Formulaire de prise de contact."
      />
      <div className="page__inner contact-layout">
        <header className="page__hero contact-header">
          <p className="page__eyebrow">Écrivez-nous</p>
          <h1 className="page__title">Contact</h1>
          <p className="page__lead">
            Une question sur nos vins, la distribution ou un partenariat ? Nous vous
            répondons dans les meilleurs délais.
          </p>
        </header>

        <div className="contact-grid">
          <aside className="contact-info">
            <h2 className="contact-info__title">Coordonnées</h2>
            <dl className="contact-dl">
              <dt>Siège</dt>
              <dd>
                {legal.companyName}
                <br />
                {legal.addressLine1}
                <br />
                {legal.addressLine2}, {legal.country}
              </dd>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${legal.email}`}>{legal.email}</a>
              </dd>
              <dt>Téléphone</dt>
              <dd>
                <a href={`tel:${legal.phoneTel}`}>{legal.phoneDisplay}</a>
              </dd>
              <dt>Horaires</dt>
              <dd>{legal.openingHours}</dd>
            </dl>
          </aside>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {sent ? (
              <p className="contact-form__success" role="status">
                Merci pour votre message. Il a bien été envoyé à {legal.email}.
              </p>
            ) : (
              <>
                {errorMessage && (
                  <p className="contact-form__success" role="alert">
                    {errorMessage}
                  </p>
                )}
                <div className="contact-form__row">
                  <label htmlFor="name">Nom</label>
                  <input id="name" name="name" type="text" required autoComplete="name" />
                </div>
                <div className="contact-form__row">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                  />
                </div>
                <div className="contact-form__row">
                  <label htmlFor="subject">Sujet</label>
                  <input id="subject" name="subject" type="text" required />
                </div>
                <div className="contact-form__row">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={5} required />
                </div>
                <button
                  type="submit"
                  className="btn btn--primary contact-form__submit"
                  disabled={sending}
                >
                  {sending ? 'Envoi en cours...' : 'Envoyer'}
                </button>
              </>
            )}
          </form>
        </div>

        <section className="contact-map" aria-labelledby="contact-map-title">
          <h2 id="contact-map-title" className="contact-map__title">
            Nous trouver
          </h2>
          <p className="contact-map__venue">
            <strong>{legal.mapVenueName}</strong>
            <span className="contact-map__venue-coords" aria-label="Coordonnées du marqueur">
              {' — '}
              {legal.mapVenueCoordsDms}
            </span>
          </p>
          <div className="contact-map__frame">
            <div className="contact-map__pin-label" aria-hidden="true">
              {legal.mapVenueName}
            </div>
            <iframe
              title={`${legal.mapVenueName} — Bafoussam, Cameroun`}
              src={legal.mapEmbedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="contact-map__note">
            Carte centrée sur Bafoussam. Données ©{' '}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
            >
              OpenStreetMap
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
