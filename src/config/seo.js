/** Titre de marque et textes par défaut pour le référencement (SEO). */
export const SITE_NAME = 'SOCAVIN'
export const DEFAULT_PAGE_TITLE = 'Vins d’exception, production & distribution'
export const DEFAULT_DESCRIPTION =
  "SOCAVIN : vins d’exception pour professionnels et amateurs, terroirs camerounais, dix références, traçabilité et qualité. Bafoussam, Ouest, Cameroun."

/**
 * URL publique absolue du site (ex. https://www.exemple.cm), sans barre oblique finale.
 * À définir en production : variable d’environnement Vite `VITE_SITE_URL`.
 */
export function getSiteUrl() {
  return (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '')
}

/**
 * Titre d’onglet : segment de page + marque, ou accueil par défaut.
 */
export function buildPageTitle(pageTitle) {
  if (!pageTitle) return `${SITE_NAME} — ${DEFAULT_PAGE_TITLE}`
  return `${pageTitle} | ${SITE_NAME}`
}

/**
 * Lien canonique absolu, ou null si `VITE_SITE_URL` n’est pas défini.
 */
export function buildCanonicalUrl(pathname) {
  const base = getSiteUrl()
  if (!base) return null
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`
  return `${base}${path}`
}

/**
 * Visuel pour Open Graph (URL absolue). Option : `VITE_OG_IMAGE`, sinon /favicon.svg si l’URL de site est connue.
 */
export function getOgImageUrl() {
  const fromEnv = import.meta.env.VITE_OG_IMAGE
  if (fromEnv) return fromEnv
  const base = getSiteUrl()
  if (!base) return null
  return `${base}/favicon.svg`
}
