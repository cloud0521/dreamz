import { Link, useParams } from 'react-router-dom'
import type { MetaFunction } from 'react-router'
import Container from '../components/Container'
import DesignProductDetails from '../components/DesignProductDetails'
import { invitationDesigns } from '../data/designs'

export const meta: MetaFunction = ({ params }) => {
  const design = invitationDesigns.find((item) => item.slug === params.slug)

  if (!design) {
    return [
      { title: 'Design Not Found | DreamZ' },
      { name: 'robots', content: 'noindex, nofollow' },
    ]
  }

  const title = design.seoTitle
  const description = design.seoDescription
  const url = `https://www.dreamzinvites.asia/designs/${design.slug}`

  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'DreamZ' },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:url', content: url },
    { property: 'og:image', content: 'https://www.dreamzinvites.asia/og-dreamz.jpg' },
    { property: 'og:image:alt', content: `${title} preview` },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: 'https://www.dreamzinvites.asia/og-dreamz.jpg' },
  ]
}

function DesignDetailPage() {
  const { slug } = useParams()
  const design = invitationDesigns.find((item) => item.slug === slug)

  if (!design) {
    return (
      <main className="product-not-found">
        <Container>
          <div>
            <p className="eyebrow">DreamZ collection</p>
            <h1>Design not found.</h1>
            <p>The invitation design you’re looking for doesn’t exist.</p>
            <Link className="button-primary" to="/designs">Back to all designs</Link>
          </div>
        </Container>
      </main>
    )
  }

  return <DesignProductDetails design={design} />
}

export default DesignDetailPage
