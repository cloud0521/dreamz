import monogram from './assets/pearl-ivory-monogram.png'
import { pearlWedding } from './wedding'

export function PearlMonogram() {
  return <img className="pr-pearl-monogram" src={monogram}
    alt={pearlWedding.identity.shortNames} width="560" height="491" />
}
