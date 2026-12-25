/** עוזרי JSON-LD (schema.org) — לשימוש בעמודים דרך רכיב Seo */

import { site } from '../config/site';
import type { FaqItem } from '../data/batteryTypes';

const abs = (path = '/') => new URL(path, site.url).href;

/** ישות העסק המקומי — בסיס לכל סכמת LocalBusiness */
export function localBusinessSchema(extra: Record<string, any> = {}) {
  const branch = site.branches[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoPartsStore',
    '@id': abs('/#business'),
    name: site.name,
    alternateName: ['יאיר מצברים', 'Yar Batteries'],
    description: site.description,
    url: site.url,
    telephone: `+972${site.phone.primaryDial.replace(/^0/, '')}`,
    email: site.email,
    image: abs('/images/og-default.jpg'),
    logo: abs('/images/logo.png'),
    priceRange: '₪₪',
    currenciesAccepted: 'ILS',
    paymentAccepted: 'מזומן, כרטיס אשראי',
    areaServed: { '@type': 'Country', name: 'ישראל' },
    address: branch
      ? {
          '@type': 'PostalAddress',
          streetAddress: branch.street,
          addressLocality: branch.city,
          addressCountry: 'IL',
        }
      : undefined,
    geo: branch
      ? { '@type': 'GeoCoordinates', latitude: branch.geo.lat, longitude: branch.geo.lng }
      : undefined,
    openingHoursSpecification: site.schemaHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.trust.rating,
      reviewCount: site.trust.reviewsCount,
    },
    ...extra,
  };
}

/** סכמת שירות */
export function serviceSchema(name: string, description: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: name,
    name,
    description,
    url: abs(url),
    provider: { '@type': 'AutoPartsStore', '@id': abs('/#business'), name: site.name },
    areaServed: { '@type': 'Country', name: 'ישראל' },
  };
}

/** סכמת מוצר/קטגוריה עם הצעת מחיר */
export function productSchema(opts: {
  name: string;
  description: string;
  url: string;
  priceFrom: number;
  brand?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: opts.name,
    description: opts.description,
    url: abs(opts.url),
    category: 'מצברים לרכב',
    brand: opts.brand ? { '@type': 'Brand', name: opts.brand } : undefined,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'ILS',
      lowPrice: opts.priceFrom,
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'AutoPartsStore', name: site.name },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.trust.rating,
      reviewCount: site.trust.reviewsCount,
    },
  };
}

/** סכמת שאלות נפוצות */
export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

/** סכמת פירורי לחם */
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.url),
    })),
  };
}

/** סכמת מאמר */
export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    image: abs(opts.image ?? '/images/og-default.jpg'),
    url: abs(opts.url),
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    inLanguage: 'he-IL',
    author: { '@type': 'Organization', name: site.name },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: abs('/images/logo.png') },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(opts.url) },
  };
}

/** סכמת ארגון + אתר (לעמוד הבית) — עוזר לגוגל להציג את שם האתר במקום "Vercel" */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs('/#website'),
    name: site.name,
    alternateName: ['יאיר מצברים', 'Yar Batteries'],
    url: site.url,
    inLanguage: 'he-IL',
    publisher: {
      '@type': 'Organization',
      '@id': abs('/#organization'),
      name: site.name,
      url: site.url,
      logo: {
        '@type': 'ImageObject',
        url: abs('/images/logo.png'),
      },
    },
  };
}
