import shop from '../data/shop.json'

// Helper functions for creating structured data (JSON-LD)

export function createWebSiteStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://telecom-electronics.com/#website',
    name: 'Telecom Electronics',
    url: 'https://telecom-electronics.com',
    description: 'Your trusted partner for advanced security and surveillance solutions in Patna, Bihar',
    publisher: {
      '@type': 'Organization',
      '@id': 'https://telecom-electronics.com/#organization',
      name: 'Telecom Electronics',
      url: 'https://telecom-electronics.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://telecom-electronics.com/logo.png'
      }
    }
  }
}

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// Only add facts here that customers can verify on the site. Do not add an
// aggregateRating: Google does not allow businesses to mark up their own rating.
export function createLocalBusinessStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ElectronicsStore',
    '@id': 'https://telecom-electronics.com/#business',
    name: shop.name,
    description: shop.intro,
    image: 'https://telecom-electronics.com/og-image.jpg',
    logo: 'https://telecom-electronics.com/logo.png',
    url: 'https://telecom-electronics.com/',
    telephone: shop.primaryPhone,
    email: shop.email,
    foundingDate: '1984',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${shop.address.line1}, ${shop.address.line2}`,
      addressLocality: shop.address.city,
      addressRegion: shop.address.state,
      postalCode: shop.address.pincode,
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 25.605609,
      longitude: 85.138716
    },
    areaServed: { '@type': 'City', name: 'Patna' },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: WEEKDAYS,
        opens: '10:00',
        closes: '21:00'
      }
    ]
  }
}

export function createProductStructuredData(product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image || 'https://telecom-electronics.com/product-placeholder.jpg',
    description: product.description || `${product.name} from Telecom Electronics`,
    brand: {
      '@type': 'Brand',
      name: product.brand || 'Telecom Electronics'
    },
    offers: {
      '@type': 'Offer',
      url: `https://telecom-electronics.com/products#${product.id}`,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Telecom Electronics'
      }
    }
  }
}

export function createBreadcrumbStructuredData(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  }
}
