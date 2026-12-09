import type { LinksFunction, MetaFunction } from 'react-router'
import Container from '../components/Container'
import DesignCard from '../components/DesignCard'
import { invitationDesigns } from '../data/designs'


export const meta: MetaFunction = () => {
  return [
    {
      title: 'Digital Wedding Invitation Designs | DreamZ Philippines',
    },
    {
      name: 'description',
      content:
        'Explore elegant digital wedding invitation designs from DreamZ, personalized for couples planning a wedding in the Philippines.',
    },
    {
      property: 'og:title',
      content: 'Digital Wedding Invitation Designs | DreamZ Philippines',
    },
    {
      property: 'og:description',
      content:
        'Explore elegant digital wedding invitation designs from DreamZ, personalized for couples planning a wedding in the Philippines.',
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
      content: 'https://www.dreamzinvites.asia/designs',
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
      content: 'Digital Wedding Invitation Designs | DreamZ Philippines',
    },
    {
      name: 'twitter:description',
      content:
        'Explore elegant digital wedding invitation designs from DreamZ, personalized for couples planning a wedding in the Philippines.',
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
    href: 'https://www.dreamzinvites.asia/designs',
  },
]

function DesignsPage() {
  return (
    <>
    

      <main className="collection-page">
        <Container>
          <div className="collection-page-heading">
            <p className="eyebrow">DreamZ collection</p>
            <h1>Explore Digital Wedding Invitation Designs.</h1>
            <p>Thoughtfully personalized designs for weddings across the Philippines.</p>
          </div>
          <div className="design-grid">
            {invitationDesigns.map((design) => (
              <DesignCard key={design.id} design={design} />
            ))}
          </div>
        </Container>
      </main>
    </>
  )
}

export default DesignsPage
