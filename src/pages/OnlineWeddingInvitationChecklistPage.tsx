import { Link } from 'react-router-dom'
import Container from '../components/Container'
import type { LinksFunction, MetaFunction } from 'react-router'

const pageTitle = 'What to Include in an Online Wedding Invitation | DreamZ'
const pageDescription =
  'Use this wedding invitation checklist to gather your ceremony, reception, venue, attire, entourage, and RSVP details before sharing your online invitation.'

export const meta: MetaFunction = () => [
  { title: pageTitle },
  { name: 'description', content: pageDescription },
  { property: 'og:title', content: pageTitle },
  { property: 'og:description', content: pageDescription },
  { property: 'og:type', content: 'article' },
  { property: 'og:site_name', content: 'DreamZ' },
  { property: 'og:url', content: 'https://www.dreamzinvites.asia/guides/online-wedding-invitation-checklist' },
  { property: 'og:image', content: 'https://www.dreamzinvites.asia/og-dreamz.jpg' },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:title', content: pageTitle },
  { name: 'twitter:description', content: pageDescription },
  { name: 'twitter:image', content: 'https://www.dreamzinvites.asia/og-dreamz.jpg' },
]

export const links: LinksFunction = () => [
  { rel: 'canonical', href: 'https://www.dreamzinvites.asia/guides/online-wedding-invitation-checklist' },
]

export default function OnlineWeddingInvitationChecklistPage() {
  return (
    <main className="py-12 sm:py-20 lg:py-24">
      <Container>
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-dreamz-muted">
            <Link className="underline underline-offset-4" to="/">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link className="underline underline-offset-4" to="/guides">Wedding invitation guides</Link>
            <span aria-hidden="true"> / </span>
            <span>Invitation checklist</span>
          </nav>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.25em] text-dreamz-burgundy">
            A practical planning guide
          </p>
          <h1 className="mt-4 font-display text-[2.6rem] font-medium leading-[1.05] text-dreamz-charcoal sm:text-6xl">
            What to include in an online wedding invitation
          </h1>
          <p className="mt-6 text-lg leading-8 text-dreamz-muted">
            An online wedding invitation should feel personal and make the next
            step easy for guests. Before you share the link, gather the details
            below and decide which ones are right for your celebration.
          </p>

          <div className="mt-10 space-y-10 text-dreamz-charcoal">
            <section>
              <h2 className="font-display text-3xl font-medium">1. The invitation itself</h2>
              <p className="mt-3 leading-8 text-dreamz-muted">
                Confirm how you want your names written, who is hosting or
                extending the invitation, and the tone you want guests to hear
                in the wording. If you are including family names or a
                dedication, confirm spellings with everyone involved.
              </p>
            </section>
            <section>
              <h2 className="font-display text-3xl font-medium">2. Date, time, and ceremony venue</h2>
              <p className="mt-3 leading-8 text-dreamz-muted">
                Include the complete date, ceremony start time, venue name, and
                address. If helpful, add a map link that opens the exact
                entrance or meeting point guests should use. Ask someone who
                has not planned the wedding to try the link on a phone.
              </p>
            </section>
            <section>
              <h2 className="font-display text-3xl font-medium">3. Reception and day-of details</h2>
              <p className="mt-3 leading-8 text-dreamz-muted">
                If the reception is at another location, list its name,
                address, map, and start time separately. Add a short timeline,
                parking or transport notes, and a day-of contact only if those
                details will make arrival easier.
              </p>
            </section>
            <section>
              <h2 className="font-display text-3xl font-medium">4. Attire, entourage, and family details</h2>
              <p className="mt-3 leading-8 text-dreamz-muted">
                Explain the dress code in plain language and add a color guide
                if guests need one. You may include the wedding party,
                principal sponsors, or other family and entourage information
                when it is useful to your guests. These sections are optional;
                follow the customs and preferences of your families.
              </p>
            </section>
            <section>
              <h2 className="font-display text-3xl font-medium">5. RSVP instructions</h2>
              <p className="mt-3 leading-8 text-dreamz-muted">
                State the RSVP deadline and how guests should respond. If you
                need a meal choice, attendance count, or a note from guests,
                explain that before they open the form. Be clear about whether
                the invitation is for named guests only and whom to contact if
                plans change.
              </p>
            </section>
            <section>
              <h2 className="font-display text-3xl font-medium">6. Personal touches and helpful links</h2>
              <p className="mt-3 leading-8 text-dreamz-muted">
                Add only the personal details you want to share: a short love
                story, a photo gallery, music, a countdown, or gift guidance.
                If the invitation link can be forwarded, avoid placing private
                guest information or details you would not want widely shared.
              </p>
            </section>
            <section className="rounded-3xl bg-dreamz-cream p-6 sm:p-8">
              <h2 className="font-display text-3xl font-medium">Before you send it</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-dreamz-muted">
                <li>Read every name, date, time, and address out loud.</li>
                <li>Open every map, RSVP, and contact link on a phone.</li>
                <li>Ask someone unfamiliar with the plan to find the ceremony and reception details.</li>
                <li>Send the invitation link through the channel your guests already use.</li>
              </ul>
            </section>
          </div>

          <p className="mt-10 leading-8 text-dreamz-muted">
            Need wording examples too? Continue to our{' '}
            <Link className="font-medium text-dreamz-burgundy underline underline-offset-4" to="/guides/filipino-wedding-invitation-wording">wedding invitation wording guide</Link>.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 border-t border-black/10 pt-7">
            <Link className="font-semibold text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4" to="/designs">Explore DreamZ designs</Link>
            <Link className="font-semibold text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4" to="/contact">Request a free preview</Link>
          </div>
        </article>
      </Container>
    </main>
  )
}
