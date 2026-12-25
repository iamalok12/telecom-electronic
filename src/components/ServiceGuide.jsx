import { Link } from 'react-router-dom'
import SectionHeader from './SectionHeader'
import SEO from './SEO'
import { createBreadcrumbStructuredData } from '../utils/structuredData'
import shop from '../data/shop.json'
import { getCtaLinks } from '../utils/links'
import { PhoneIcon, WhatsAppIcon, CheckIcon } from './Icons'

const SITE = 'https://telecom-electronics.com'

/** Layout for the Patna service pages. Text comes from src/data/guides.json. */
export default function ServiceGuide({ guide }) {
  const cta = getCtaLinks()
  const url = `${SITE}${guide.path}`

  return (
    <div className="container-x py-14 md:py-20">
      <SEO
        title={guide.seoTitle}
        description={guide.seoDescription}
        url={url}
        structuredData={createBreadcrumbStructuredData([
          { name: 'Home', url: `${SITE}/` },
          { name: guide.title, url },
        ])}
      />
      <SectionHeader as="h1" eyebrow={guide.eyebrow} title={guide.title} subtitle={guide.intro} />

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={cta.tel} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold transition">
          <PhoneIcon className="w-5 h-5" /> Call {shop.primaryPhone}
        </a>
        <a href={cta.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition">
          <WhatsAppIcon className="w-5 h-5" /> WhatsApp for a quote
        </a>
      </div>

      <div className="mt-14 max-w-3xl space-y-12">
        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-bold text-gray-900">{section.heading}</h2>
            {section.text && <p className="mt-3 text-gray-600 leading-relaxed">{section.text}</p>}
            {section.points && (
              <ul className="mt-4 space-y-3">
                {section.points.map((point) => (
                  <li key={point.title} className="flex items-start gap-3 text-gray-600 leading-relaxed">
                    <CheckIcon className="w-5 h-5 mt-0.5 text-brand-600 shrink-0" />
                    <span><strong className="text-gray-900">{point.title}:</strong> {point.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section>
          <h2 className="text-2xl font-bold text-gray-900">Common questions</h2>
          <div className="mt-4 space-y-6">
            {guide.questions.map((item) => (
              <div key={item.q}>
                <h3 className="font-semibold text-gray-900">{item.q}</h3>
                <p className="mt-1.5 text-gray-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900">Visit our shop in Patna</h2>
          <p className="mt-3 text-gray-600 leading-relaxed">{shop.address.full}</p>
          {shop.hours.map((h) => (
            <p key={h.day} className="text-gray-600">{h.day}: {h.time}</p>
          ))}
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-brand-600">
            <Link to={guide.related.path} className="hover:text-brand-700">{guide.related.name}</Link>
            <Link to="/products" className="hover:text-brand-700">Browse CCTV products</Link>
            <Link to="/contact" className="hover:text-brand-700">Map and contact details</Link>
          </p>
        </section>
      </div>
    </div>
  )
}
