// Width of the wordmark and slogan artwork, and the pixel columns in the gaps
// around each letter. Measure these again if the artwork is regenerated.
const ART_WIDTH = 2865
const NAME_EDGES = [877, 1100, 1303, 1552, 1771, 1830, 2043, 2228, 2459, 2656, 2847]
const SLOGAN_EDGES = [
  19, 151, 289, 414, 559, 690, 873, 1055, 1200, 1308, 1479, 1585, 1693, 1824, 1928, 2119, 2299, 2353, 2483, 2544,
  2677, 2809, 2849,
]

/** One window per letter onto the same image, so each can fade in by itself */
function Letters({ src, edges }: { src: string; edges: number[] }) {
  return edges.slice(0, -1).map((left, i) => {
    const width = edges[i + 1] - left
    return (
      <span
        key={left}
        className="lockup__letter"
        style={{ left: `${(left / ART_WIDTH) * 100}%`, width: `${(width / ART_WIDTH) * 100}%` }}
      >
        <img
          src={src}
          alt=""
          style={{ left: `${(-left / width) * 100}%`, width: `${(ART_WIDTH / width) * 100}%` }}
        />
      </span>
    )
  })
}

/**
 * DABI ARCHITECTS with the slogan under it, as used in the intro and the
 * navbar. It starts hidden; revealLockup() in lib/lockup brings it in.
 * The images are decorative, so give the surrounding element the text.
 *
 * `small` uses the navbar-size artwork, whose thin strokes are a little heavier
 * so they do not break up at a few hundred pixels wide.
 */
export default function BrandLockup({ small = false }: { small?: boolean }) {
  const art = (name: string) => `/images/brand/dabi-architects-${name}${small ? '-small' : ''}.webp`

  return (
    <span className="lockup">
      <span className="lockup__row lockup__row--name">
        <img className="lockup__word" src={art('wordmark-dabi')} alt="" />
        <Letters src={art('wordmark-architects')} edges={NAME_EDGES} />
      </span>
      <span className="lockup__row lockup__row--slogan">
        <Letters src={art('slogan')} edges={SLOGAN_EDGES} />
      </span>
    </span>
  )
}
