import { Link } from 'react-router-dom'
import Container from '../components/Container'
import type { LinksFunction, MetaFunction } from 'react-router'

const pageTitle = 'Wedding Invitation Wording Examples for Filipino Couples | DreamZ'
const pageDescription =
  'Adapt these formal, modern, and Filipino wedding invitation wording examples. See a simple order for names, ceremony and reception details, and RSVP.'

export const meta: MetaFunction = () => [
  { title: pageTitle },
  { name: 'description', content: pageDescription },
  { property: 'og:title', content: pageTitle },
  { property: 'og:description', content: pageDescription },
  { property: 'og:type', content: 'article' },
  { property: 'og:site_name', content: 'DreamZ' },
  { property: 'og:url', content: 'https://www.dreamzinvites.asia/guides/filipino-wedding-invitation-wording' },
  { property: 'og:image', content: 'https://www.dreamzinvites.asia/og-dreamz.jpg' },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:title', content: pageTitle },
  { name: 'twitter:description', content: pageDescription },
  { name: 'twitter:image', content: 'https://www.dreamzinvites.asia/og-dreamz.jpg' },
]

export const links: LinksFunction = () => [
  { rel: 'canonical', href: 'https://www.dreamzinvites.asia/guides/filipino-wedding-invitation-wording' },
]

export default function FilipinoWeddingInvitationWordingPage() {
  return (
    <main className="py-12 sm:py-20 lg:py-24">
      <Container>
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-dreamz-muted">
            <Link className="underline underline-offset-4" to="/">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link className="underline underline-offset-4" to="/guides">Wedding invitation guides</Link>
            <span aria-hidden="true"> / </span>
            <span>Wording examples</span>
          </nav>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.25em] text-dreamz-burgundy">
            Wording you can make your own
          </p>
          <h1 className="mt-4 font-display text-[2.6rem] font-medium leading-[1.05] text-dreamz-charcoal sm:text-6xl">
            Wedding invitation wording examples for Filipino couples
          </h1>
          <p className="mt-6 text-lg leading-8 text-dreamz-muted">
            The best invitation wording sounds like the people getting
            married. Use these examples as starting points, then adjust the
            host line, family names, language, and formality to suit your
            families and celebration.
          </p>

          <div className="mt-10 space-y-10 text-dreamz-charcoal">
            <section>
              <h2 className="font-display text-3xl font-medium">A simple order for the details</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-dreamz-muted">
                <li>Optional host or family line</li>
                <li>Couple’s names and invitation sentence</li>
                <li>Wedding date, ceremony time, and venue</li>
                <li>Reception details, if they are separate</li>
                <li>Attire notes and RSVP deadline with instructions</li>
              </ol>
            </section>

            <section className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dreamz-burgundy">Formal English</p>
              <p className="mt-4 leading-8 text-dreamz-muted">
                Together with their families,<br />
                <strong className="font-semibold text-dreamz-charcoal">[Name] and [Name]</strong><br />
                joyfully invite you to celebrate their marriage.<br />
                [Day, date, and time]<br />
                [Ceremony venue and address]<br />
                Reception to follow at [reception venue].<br />
                Kindly reply by [RSVP date] at [RSVP link or contact].
              </p>
              <p className="mt-4 text-sm leading-6 text-dreamz-muted">
                If you include parents or hosts by name, confirm the preferred
                order and spelling with them first.
              </p>
            </section>

            <section className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dreamz-burgundy">Modern and concise</p>
              <p className="mt-4 leading-8 text-dreamz-muted">
                With full hearts,<br />
                <strong className="font-semibold text-dreamz-charcoal">[Name] &amp; [Name]</strong><br />
                invite you to witness their vows and celebrate with them.<br />
                [Date] · [Time] · [Ceremony venue]<br />
                Dinner and celebration to follow at [reception venue].<br />
                Please let us know by [RSVP date]: [RSVP link].
              </p>
            </section>

            <section className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dreamz-burgundy">Filipino wording</p>
              <p className="mt-4 leading-8 text-dreamz-muted">
                Sa piling ng aming mga pamilya,<br />
                malugod namin kayong inaanyayahan sa pagdiriwang ng aming kasal.<br />
                <strong className="font-semibold text-dreamz-charcoal">[Pangalan] at [Pangalan]</strong><br />
                [Araw, petsa, at oras]<br />
                [Lugar ng seremonya at address]<br />
                Susundan ito ng salu-salo sa [lugar ng reception].<br />
                Mangyaring magbigay ng tugon bago ang [petsa] sa [RSVP link o contact].
              </p>
              <p className="mt-4 text-sm leading-6 text-dreamz-muted">
                You can keep venue names or attire instructions in English if
                that is clearest for your guests. For a bilingual invitation,
                pair a short Filipino welcome with English event details.
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl font-medium">Keep the wording warm and easy to follow</h2>
              <p className="mt-3 leading-8 text-dreamz-muted">
                Give the date, time, and venue their own clear lines. Put the
                RSVP deadline where guests can find it quickly. If your
                ceremony and reception happen in different places, label each
                one separately and provide a map link for both. Keep extra
                family traditions, dress guidance, and gift notes in their own
                sections so the invitation remains easy to read on a phone.
              </p>
            </section>

            <section className="rounded-3xl bg-dreamz-cream p-6 sm:p-8">
              <h2 className="font-display text-3xl font-medium">Before sending</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-dreamz-muted">
                <li>Check names and family titles with the people named.</li>
                <li>Confirm the date, ceremony time, and venue addresses.</li>
                <li>Ask someone from each side of the family to review the tone and wording.</li>
                <li>Tap the RSVP and map links on a phone before sharing.</li>
              </ul>
            </section>
          </div>

          <p className="mt-10 leading-8 text-dreamz-muted">
            Still gathering event information? Use our{' '}
            <Link className="font-medium text-dreamz-burgundy underline underline-offset-4" to="/guides/online-wedding-invitation-checklist">online wedding invitation checklist</Link>.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 border-t border-black/10 pt-7">
            <Link className="font-semibold text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4" to="/pricing">See starting prices</Link>
            <Link className="font-semibold text-dreamz-burgundy underline decoration-dreamz-gold underline-offset-4" to="/contact">Request a free preview</Link>
          </div>
        </article>
      </Container>
    </main>
  )
}
