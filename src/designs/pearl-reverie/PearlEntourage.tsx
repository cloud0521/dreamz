import type { WeddingExperience } from '../timeless-ivory/src/types/wedding'
import { motion, useReducedMotion } from 'framer-motion'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import divider from './assets/entourage/entourage-infinity-divider.webp'
import ribbon from './assets/entourage/heirloom-ribbon.webp'
import flowers from './assets/entourage/heirloom-flowers.webp'
import './PearlEntourage.css'

type Entourage = NonNullable<WeddingExperience['entourage']>

const roleOrder = [
  'Parents of the Groom', 'Parents of the Bride', 'Maid of Honor', 'Best Man',
  'Principal Sponsors', 'Bridesmaids', 'Groomsmen', 'Flower Girl', 'Ring Bearer',
]

export function PearlEntourage({ members, sponsorPairs }: {
  members: Entourage
  sponsorPairs: readonly (readonly string[])[]
}) {
  const reduced = useReducedMotion()
  if (!members.length) return null
  const configuredRoles = new Set(members.map(member => member.role))
  const roles = [...roleOrder.filter(role => configuredRoles.has(role)),
    ...Array.from(configuredRoles).filter(role => !roleOrder.includes(role))]

  return <section className="pr-entourage" id="entourage" aria-labelledby="pr-entourage-title">
    <DesignFontStylesheet design="pearl-entourage" href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" />
    <div className="pr-entourage-stationery">
      <div className="pr-entourage-sheets" aria-hidden="true"><span /><span /><span /></div>
      <header className="pr-entourage-heading">
        <img className="pr-entourage-ribbon" src={ribbon} alt="" width="1200" height="262" loading="lazy" />
        <p>With our loved ones</p>
        <h2 id="pr-entourage-title"><span>Wedding</span>{' '}<span>Entourage</span></h2>
        <img className="pr-entourage-divider" src={divider} alt="" width="484" height="33" loading="lazy" />
      </header>
      <div className="pr-entourage-roster">
        {roles.map((role, index) => {
          const group = members.filter(member => member.role === role)
          const isSponsors = role === 'Principal Sponsors'
          const pairs = isSponsors
            ? sponsorPairs.map(pair => pair.flatMap(id => group.filter(member => member.id === id)))
              .filter(pair => pair.length === 2)
            : []
          const paired = new Set(pairs.flat().map(member => member.id))
          const individuals = group.filter(member => !paired.has(member.id))
          const headingId = `pr-entourage-role-${index}`

          return <motion.section className={isSponsors ? 'pr-entourage-group pr-entourage-sponsors' : 'pr-entourage-group'}
            key={role} aria-labelledby={headingId}
            initial={reduced ? false : { opacity: .55, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .35 }}
            transition={{ duration: reduced ? 0 : .65, ease: 'easeOut' }}>
            <h3 id={headingId}><span>{role}</span></h3>
            {pairs.length > 0 && <div className="pr-entourage-pairs">
              {pairs.map(pair => <ul key={pair[0].id} className="pr-entourage-names pr-entourage-pair">
                {pair.map(member => <li key={member.id}>{member.name}</li>)}
              </ul>)}
            </div>}
            {isSponsors && individuals.length > 0 && <h4>Individual Sponsors</h4>}
            {individuals.length > 0 && <ul className="pr-entourage-names">
              {individuals.map(member => <li key={member.id}>{member.name}</li>)}
            </ul>}
          </motion.section>
        })}
      </div>
      <footer className="pr-entourage-finish" aria-hidden="true">
        <img className="pr-entourage-divider" src={divider} alt="" width="484" height="33" loading="lazy" />
        <img className="pr-entourage-flowers" src={flowers} alt="" width="1200" height="385" loading="lazy" />
      </footer>
    </div>
  </section>
}
