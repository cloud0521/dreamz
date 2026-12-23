import illustration from './assets/attire-fashion-sketches.webp'
import divider from './assets/story/story-pearl-divider.webp'
import { pearlWedding as wedding, pearlPalette } from './wedding'
import './PearlAttire.css'

export function PearlAttire() {
  const { dressCode } = wedding.schedule

  return <section className="pr-attire" id="attire" aria-labelledby="pr-attire-title">
    <div className="pr-attire-layout">
      <header className="pr-attire-heading">
        <p className="pr-attire-eyebrow">Attire Guide</p>
        <h2 id="pr-attire-title">{dressCode.name}</h2>
        <img className="pr-attire-divider" src={divider} alt="" width="433" height="53" loading="lazy" />
        <p className="pr-attire-description">{dressCode.description}</p>
        {wedding.copy.attireNote && <p className="pr-attire-note">{wedding.copy.attireNote}</p>}
      </header>
      <figure className="pr-attire-illustration">
        <img src={illustration} alt="Fashion sketches of a draped evening gown and a tailored suit"
          width="800" height="1200" loading="lazy" decoding="async" />
      </figure>
      <div className="pr-attire-palette">
        <h3>Color Palette</h3>
        <ul className="pr-attire-swatches">
          {pearlPalette.map(({ name, color }) => <li key={name}>
            <span className="pr-attire-swatch" style={{ backgroundColor: color }} aria-hidden="true" />
            <span>{name}</span>
          </li>)}
        </ul>
      </div>
    </div>
  </section>
}
