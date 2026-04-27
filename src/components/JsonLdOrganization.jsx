import { useMemo } from 'react'
import { legal } from '../data/legal'
import { getSiteUrl } from '../config/seo'

const LAT = 5.4781944
const LON = 10.4536111

/**
 * Données structurées schema.org (Organization + WebSite) pour moteurs et enrichissements.
 */
export default function JsonLdOrganization() {
  const base = useMemo(() => {
    const fromEnv = getSiteUrl()
    if (fromEnv) return fromEnv
    if (typeof window !== 'undefined') return window.location.origin
    return ''
  }, [])

  const jsonLd = useMemo(() => {
    if (!base) return null
    const orgId = `${base}#organization`
    const siteId = `${base}#website`
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': orgId,
          name: legal.companyName,
          legalName: legal.mapVenueName,
          url: base,
          email: legal.email,
          telephone: legal.phoneTel,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Bafoussam',
            addressRegion: legal.addressLine2,
            streetAddress: legal.addressLine1,
            addressCountry: 'CM',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: LAT,
            longitude: LON,
          },
        },
        {
          '@type': 'WebSite',
          '@id': siteId,
          name: legal.companyName,
          url: base,
          inLanguage: 'fr',
          description:
            "Production et distribution de vins d’exception — SOCAVIN, Bafoussam, Cameroun.",
          publisher: { '@id': orgId },
        },
      ],
    }
  }, [base])

  if (!jsonLd) return null

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
