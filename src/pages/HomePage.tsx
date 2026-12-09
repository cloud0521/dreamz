import type { LinksFunction, MetaFunction } from 'react-router'
import HeroSection from '../sections/HeroSection'
import DesignShowcaseSection from '../sections/DesignShowcaseSection'
import BenefitsSection from '../sections/BenefitsSection'
import HowItWorksSection from '../sections/HowItWorksSection'
import TrustSection from '../sections/TrustSection'
import FreePreviewSection from '../sections/FreePreviewSection'
import PricingSection from '../sections/PricingSection'
import FAQSection from '../sections/FAQSection'
import FinalCTASection from '../sections/FinalCTASection'

export const meta: MetaFunction = () => {
  return [
    {
      title: 'Digital Wedding Invitations in the Philippines | DreamZ',
    },
    {
      name: 'description',
      content:
        'DreamZ creates custom online wedding invitations for couples across the Philippines, with RSVP, venue maps, photos, music, and a free personalized preview.',
    },
    {
      property: 'og:title',
      content: 'Digital Wedding Invitations in the Philippines | DreamZ',
    },
    {
      property: 'og:description',
      content:
        'DreamZ creates custom online wedding invitations for couples across the Philippines, with RSVP, venue maps, photos, music, and a free personalized preview.',
    },
    {
      property: 'og:type',
      content: 'website',
    },
    {
      property: 'og:site_name',
      content: 'DreamZ',
    },
    {
      property: 'og:url',
      content: 'https://www.dreamzinvites.asia/',
    },
    {
      property: 'og:image',
      content: 'https://www.dreamzinvites.asia/og-dreamz.jpg',
    },
    {
      property: 'og:image:alt',
      content: 'DreamZ — Elegant digital wedding invitations',
    },
    {
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      name: 'twitter:title',
      content: 'Digital Wedding Invitations in the Philippines | DreamZ',
    },
    {
      name: 'twitter:description',
      content:
        'DreamZ creates custom online wedding invitations for couples across the Philippines, with RSVP, venue maps, photos, music, and a free personalized preview.',
    },
    {
      name: 'twitter:image',
      content: 'https://www.dreamzinvites.asia/og-dreamz.jpg',
    },
  ]
}

export const links: LinksFunction = () => [
  {
    rel: 'canonical',
    href: 'https://www.dreamzinvites.asia/',
  },
]

function HomePage() {
  const siteSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.dreamzinvites.asia/#organization',
        name: 'DreamZ',
        url: 'https://www.dreamzinvites.asia/',
        logo: 'https://www.dreamzinvites.asia/dreamz.png',
        sameAs: ['https://www.facebook.com/dreamzinvitationsph'],
        description:
          'DreamZ creates custom digital wedding invitations with RSVP and wedding details for couples across the Philippines.',
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.dreamzinvites.asia/#website',
        name: 'DreamZ',
        url: 'https://www.dreamzinvites.asia/',
        publisher: { '@id': 'https://www.dreamzinvites.asia/#organization' },
        inLanguage: 'en-PH',
      },
    ],
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
      />
      <main>
        <HeroSection />
        <DesignShowcaseSection />
        <BenefitsSection />
        <HowItWorksSection />
        <TrustSection />
        <FreePreviewSection />
        <PricingSection />
        <FAQSection />
        <FinalCTASection />
      </main>
    </>
  )
}

export default HomePage
