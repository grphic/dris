import type { Arrow, Landing } from '../lib/settings'

/*
 * Arrow shapes from the ProRail "Handboek Belettering en bewegwijzering" (2019, §7.6, p. 46), in points:
 * the straight arrow points left, the diagonal one up-left; the other directions are these rotated.
 */
const STRAIGHT = 'M0 11.03 11.03 0h6.18l-8.82 8.87h15.83v4.32H8.39l8.82 8.87h-6.18z'
const DIAGONAL = 'M0 0h15.6l4.37 4.37-12.52.03 11.21 11.2-3.06 3.06-11.2-11.2L4.37 19.97 0 15.6z'
const ROTATE: Record<Arrow, [diagonal: boolean, degrees: number]> = {
  links: [false, 0],
  omhoog: [false, 90],
  rechts: [false, 180],
  omlaag: [false, 270],
  linksomhoog: [true, 0],
  rechtsomhoog: [true, 90],
  rechtsomlaag: [true, 180],
  linksomlaag: [true, 270],
}

/** Downward arrows sit at the bottom of the strip, with the landing symbol above them (handbook p. 50). */
export const arrowDown = (a: Arrow) => a.endsWith('omlaag')

/** Arrows to the left put the strip on the left of the track signs, all others on the right (handbook §8.5). */
export const arrowLeft = (a: Arrow) => a.startsWith('links')

/**
 * "Pijlaccolade": the white strip beside the track signs of a PV (perronverwijzer), with the direction arrow
 * and optionally a landing symbol (stairs, escalator, ramp, lift), as in the handbook (p. 49–50, 78).
 */
export function Accolade({ arrow, landing }: { arrow: Arrow; landing: Landing | '' }) {
  const [diagonal, deg] = ROTATE[arrow]
  const size = diagonal ? 19.97 : 24.22
  const icon = (
    <svg key="arrow" className="accolade-arrow" viewBox={`0 0 ${size} ${size}`} aria-label={`pijl ${arrow}`}>
      <path d={diagonal ? DIAGONAL : STRAIGHT} transform={`rotate(${deg} ${size / 2} ${size / 2})${diagonal ? '' : ' translate(0 1.08)'}`} />
    </svg>
  )
  const symbol = landing && (
    <img key="landing" className="accolade-landing" src={`${import.meta.env.BASE_URL}img/stijgpunt/${landing}.svg`} alt={landing} />
  )
  return <div className={`accolade${arrowDown(arrow) ? ' down' : ''}`}>{arrowDown(arrow) ? [symbol, icon] : [icon, symbol]}</div>
}
