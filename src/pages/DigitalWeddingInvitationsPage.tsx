import Container from '../components/Container'
import { Link } from 'react-router-dom'
import type { LinksFunction, MetaFunction } from 'react-router'

export const meta: MetaFunction = () => {
  return [
    {
      title: 'Custom Online Wedding Invitations with RSVP | DreamZ Philippines',
    },
    {
      name: 'description',
      content:
        'DreamZ crafts custom online wedding invitations for couples in the Philippines. Share one link for your story, wedding details, venue maps, and RSVP.',
    },
    {
      property: 'og:title',
      content: 'Custom Online Wedding Invitations with RSVP | DreamZ Philippines',
    },
    {
      property: 'og:description',
      content:
        'DreamZ crafts custom online wedding invitations for couples in the Philippines. Share one link for your story, wedding details, venue maps, and RSVP.',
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
      content: 'https://www.dreamzinvites.asia/digital-wedding-invitations',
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
      content: 'Custom Online Wedding Invitations with RSVP | DreamZ Philippines',
    },
    {
      name: 'twitter:description',
      content:
        'DreamZ crafts custom online wedding invitations for couples in the Philippines. Share one link for your story, wedding details, venue maps, and RSVP.',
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
    href: 'https://www.dreamzinvites.asia/digital-wedding-invitations',
  },
]

function DigitalWeddingInvitationsPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Custom online wedding invitations in the Philippines',
    serviceType: 'Personalized digital wedding invitation design and creation',
    description:
      'Custom digital wedding invitations for couples in the Philippines, with wedding details, venue maps, photo galleries, music, countdowns, and RSVP.',
    provider: { '@id': 'https://www.dreamzinvites.asia/#organization' },
    areaServed: { '@type': 'Country', name: 'Philippines' },
    url: 'https://www.dreamzinvites.asia/digital-wedding-invitations',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <main className="py-12 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-dreamz-burgundy">
                Custom Digital Wedding Invitations in the Philippines
              </p>

              <h1 className="mt-4 font-display text-[2.6rem] font-medium leading-[1.05] text-dreamz-charcoal sm:text-6xl">
                An Online Wedding Invitation, Made Around Your Story.
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-dreamz-muted">
                DreamZ creates custom online wedding invitations for couples
                across the Philippines. Share one beautiful link for your
                wedding story, ceremony and reception details, venue maps,
                photos, and RSVP—thoughtfully brought together for your day.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-dreamz-burgundy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-dreamz-burgundy-dark"
                >
                  Request a free personalized preview
                </Link>
                <Link
                  to="/designs"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-dreamz-burgundy/30 px-6 py-3 text-sm font-semibold text-dreamz-burgundy transition-colors hover:bg-dreamz-burgundy/5"
                >
                  Explore invitation designs
                </Link>
              </div>
            </div>

            <div className="mt-16 grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-4xl font-medium text-dreamz-charcoal">
                  More Than a Digital Card
                </h2>

                <p className="mt-5 leading-8 text-dreamz-muted">
                  Instead of sending a static image, your guests can open a
                  complete wedding invitation website with your countdown,
                  prenup photos or video, ceremony and reception details,
                  venue map links, dress code, and RSVP in one place.
                </p>
              </div>

              <div>
                <h2 className="font-display text-4xl font-medium text-dreamz-charcoal">
                  Simple for Your Guests
                </h2>

                <p className="mt-5 leading-8 text-dreamz-muted">
                  There is no app to install. Guests simply open the link on
                  phone or computer, find the details they need, and reply
                  through the RSVP experience. You can share the invitation
                  link through your usual messaging apps or email.
                </p>
              </div>
            </div>

            <div className="mt-16 border-y border-black/10 py-12">
              <h2 className="font-display text-4xl font-medium text-dreamz-charcoal">
                What Can Be Included?
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  'Personalized wedding design',
                  'RSVP tracking',
                  'Wedding countdown',
                  'Prenup photo gallery',
                  'Prenup video',
                  'Background music',
                  'Ceremony information',
                  'Reception information',
                  'Google Maps integration',
                  'Dress code',
                  'Wedding entourage',
                  'Love story',
                ].map((item) => (
                  <p
                    key={item}
                    className="border-l-2 border-dreamz-gold pl-4 text-dreamz-charcoal"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-16 grid gap-10 lg:grid-cols-2">
              <section>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-dreamz-burgundy">
                  Made for your wedding day
                </p>
                <h2 className="mt-3 font-display text-4xl font-medium text-dreamz-charcoal">
                  The details guests need, gathered in one link.
                </h2>
                <p className="mt-5 leading-8 text-dreamz-muted">
                  Bring together the ceremony and reception schedule, venue
                  directions, attire notes, entourage, and RSVP. Add the
                  photographs, music, and story that make the invitation feel
                  like yours. Choose the details that suit your celebration.
                </p>
              </section>
              <section className="rounded-3xl bg-dreamz-cream p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-dreamz-burgundy">
                  Clear from the beginning
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium text-dreamz-charcoal">
                  Personalized invitations start at ₱1,000.
                </h2>
                <p className="mt-4 leading-7 text-dreamz-muted">
                  Review the starting price and included features, then request
                  a free preview shaped around your names, date, and design
                  preference.
                </p>
                <Link
                  to="/pricing"
                  className="mt-5 inline-flex items-center font-semibold text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4"
                >
                  See wedding invitation pricing
                </Link>
              </section>
            </div>

            <section className="mt-16 border-y border-black/10 py-12">
              <h2 className="font-display text-4xl font-medium text-dreamz-charcoal">
                A personal process, from first details to final link.
              </h2>
              <ol className="mt-8 grid gap-6 sm:grid-cols-2">
                {[
                  ['01', 'Choose a design', 'Explore the DreamZ collection and choose a direction that feels right for your wedding.'],
                  ['02', 'Share your details', 'Send your names, date, wedding information, preferred design, and a favorite photo.'],
                  ['03', 'Review your preview', 'See a personalized preview before deciding whether to continue.'],
                  ['04', 'Refine and share', 'Work through your revisions, then share the finished invitation link with guests.'],
                ].map(([number, title, description]) => (
                  <li key={number} className="border-l-2 border-dreamz-gold pl-5">
                    <span className="text-xs font-semibold tracking-[0.2em] text-dreamz-burgundy">{number}</span>
                    <h3 className="mt-2 font-display text-2xl font-medium text-dreamz-charcoal">{title}</h3>
                    <p className="mt-2 leading-7 text-dreamz-muted">{description}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-16">
              <h2 className="font-display text-4xl font-medium text-dreamz-charcoal">
                Wedding invitation planning guides
              </h2>
              <p className="mt-3 leading-7 text-dreamz-muted">
                Start with the details and wording that make your invitation
                clear, personal, and easy for guests to use.
              </p>
              <ul className="mt-5 space-y-3">
                <li><Link className="font-medium text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4" to="/guides/online-wedding-invitation-checklist">What to include in an online wedding invitation</Link></li>
                <li><Link className="font-medium text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4" to="/guides/filipino-wedding-invitation-wording">Wedding invitation wording examples for Filipino couples</Link></li>
                <li><Link className="font-medium text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4" to="/guides">Browse all wedding invitation guides</Link></li>
              </ul>
            </section>

            <section className="mt-16 border-t border-black/10 pt-12">
              <h2 className="font-display text-4xl font-medium text-dreamz-charcoal">
                Questions about online wedding invitations
              </h2>
              <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
                <details className="py-5">
                  <summary className="cursor-pointer font-display text-xl font-medium text-dreamz-charcoal">Do guests need to install an app?</summary>
                  <p className="mt-3 leading-7 text-dreamz-muted">No. Guests open your invitation from a link in their browser, on a phone or computer.</p>
                </details>
                <details className="py-5">
                  <summary className="cursor-pointer font-display text-xl font-medium text-dreamz-charcoal">Can guests RSVP through the invitation?</summary>
                  <p className="mt-3 leading-7 text-dreamz-muted">Yes. Guests can send their response through the RSVP experience, helping you keep replies together.</p>
                </details>
                <details className="py-5">
                  <summary className="cursor-pointer font-display text-xl font-medium text-dreamz-charcoal">How much does a DreamZ invitation cost?</summary>
                  <p className="mt-3 leading-7 text-dreamz-muted">The listed starting price is ₱1,000. See the <Link className="font-medium text-dreamz-burgundy underline underline-offset-4" to="/pricing">pricing page</Link> for included features and details.</p>
                </details>
                <details className="py-5">
                  <summary className="cursor-pointer font-display text-xl font-medium text-dreamz-charcoal">What should we prepare for a personalized preview?</summary>
                  <p className="mt-3 leading-7 text-dreamz-muted">Share your names, wedding date, preferred design, and a favorite prenup photo to get started.</p>
                </details>
              </div>
              <Link className="mt-5 inline-flex font-semibold text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4" to="/faq">See all wedding invitation questions</Link>
            </section>

            <div className="mt-16 text-center">
              <h2 className="font-display text-4xl font-medium text-dreamz-charcoal">
                See Your Wedding Before You Decide.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-dreamz-muted">
                Request a free personalized preview using your names, wedding
                date, preferred design, and favorite prenup photo.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex rounded-full bg-dreamz-burgundy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-dreamz-burgundy-dark"
              >
                Get My Free Preview
              </a>
            </div>
          </div>
        </Container>
      </main>
    </>
  )
}

export default DigitalWeddingInvitationsPage
