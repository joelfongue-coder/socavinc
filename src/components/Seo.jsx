import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import {
  SITE_NAME,
  DEFAULT_DESCRIPTION,
  buildPageTitle,
  buildCanonicalUrl,
  getOgImageUrl,
} from '../config/seo'

/**
 * Titre, description, canonique, Open Graph et X (Twitter) par page.
 * @param {string} [title] — segment court (ex. « Accueil », « Nos références »)
 * @param {string} [description] — meta description (≈ 150–160 caractères recommandé)
 * @param {string} [image] — image OG absolue (priorité sur l’automatique)
 * @param {boolean} [noindex]
 */
export default function Seo({ title, description, image, noindex }) {
  const { pathname } = useLocation()
  const fullTitle = buildPageTitle(title)
  const desc = description || DEFAULT_DESCRIPTION
  const canonical = buildCanonicalUrl(pathname)
  const ogImage = image || getOgImageUrl()

  return (
    <Helmet>
      <html lang="fr" />
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {canonical && <link rel="canonical" href={canonical} />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_FR" />
      {ogImage && <meta property="og:image" content={ogImage} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
    </Helmet>
  )
}
