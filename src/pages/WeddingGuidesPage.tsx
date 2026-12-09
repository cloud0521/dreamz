import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../components/Container'
import type { LinksFunction, MetaFunction } from 'react-router'

const guides = [
  {
    to: '/guides/online-wedding-invitation-checklist',
    title: 'What to Include in an Online Wedding Invitation',
    description:
      'A practical checklist for wedding details, venue directions, attire, entourage, RSVP, and the final mobile check.',
    label: 'Invitation checklist',
  },
  {
    to: '/guides/filipino-wedding-invitation-wording',
    title: 'Wedding Invitation Wording Examples for Filipino Couples',
    description:
      'Adaptable formal, modern, and Filipino wording examples, with a clear order for the details guests need.',
    label: 'Wording guide',
  },
]

export const meta: MetaFunction = () => [
  { title: 'Wedding Invitation Planning Guides | DreamZ Philippines' },
  {
    name: 'description',
    content:
      'Practical wedding invitation guides for couples in the Philippines: wording examples, online invitation checklists, venue details, and RSVP tips.',
  },
  { property: 'og:title', content: 'Wedding Invitation Planning Guides | DreamZ Philippines' },
  {
    property: 'og:description',
    content:
      'Practical wedding invitation guides for couples in the Philippines: wording examples, online invitation checklists, venue details, and RSVP tips.',
  },
  { property: 'og:type', content: 'website' },
  { property: 'og:site_name', content: 'DreamZ' },
  { property: 'og:url', content: 'https://www.dreamzinvites.asia/guides' },
  { property: 'og:image', content: 'https://www.dreamzinvites.asia/og-dreamz.jpg' },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:title', content: 'Wedding Invitation Planning Guides | DreamZ Philippines' },
  {
    name: 'twitter:description',
    content:
      'Practical wedding invitation guides for couples in the Philippines, from wording to guest-ready details.',
  },
  { name: 'twitter:image', content: 'https://www.dreamzinvites.asia/og-dreamz.jpg' },
]

export const links: LinksFunction = () => [
  { rel: 'canonical', href: 'https://www.dreamzinvites.asia/guides' },
]

export default function WeddingGuidesPage() {
  return (
    <main className="py-12 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-dreamz-muted">
            <Link className="underline underline-offset-4" to="/">Home</Link>
            <span aria-hidden="true"> / </span>
            <span>Wedding invitation guides</span>
          </nav>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.25em] text-dreamz-burgundy">
            Notes for the day you’re planning
          </p>
          <h1 className="mt-4 font-display text-[2.6rem] font-medium leading-[1.05] text-dreamz-charcoal sm:text-6xl">
            Wedding invitation guides for Filipino couples.
          </h1>
          <p className="mt-6 text-lg leading-8 text-dreamz-muted">
            Thoughtful, practical help for writing your invitation and gathering
            the details your guests will need. Use what fits your celebration;
            every family and wedding is different.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
          {guides.map((guide) => (
            <article key={guide.to} className="rounded-3xl border border-black/10 bg-white p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dreamz-burgundy">
                {guide.label}
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-dreamz-charcoal">
                <Link className="hover:text-dreamz-burgundy" to={guide.to}>
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-4 leading-7 text-dreamz-muted">{guide.description}</p>
              <Link
                className="mt-6 inline-flex items-center gap-2 font-semibold text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4"
                to={guide.to}
              >
                Read the guide <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-5xl rounded-3xl bg-dreamz-cream p-7 sm:p-10">
          <h2 className="font-display text-3xl font-medium text-dreamz-charcoal">
            Want to see how your story could look?
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-dreamz-muted">
            Explore invitation designs or request a free personalized preview
            using your names, wedding date, and preferred style.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link className="font-semibold text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4" to="/designs">Explore designs</Link>
            <Link className="font-semibold text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4" to="/contact">Request a preview</Link>
          </div>
        </div>
      </Container>
    </main>
  )
}
