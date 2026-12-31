import { Flourish, Icon } from './Ornaments'

// Distance from the seal and height of each petal's arc, relative to the envelope.
const petals = [
  [-78, 52], [65, 94], [-45, 102], [87, 41], [-27, 125], [47, 72],
  [-92, 30], [21, 119], [-57, 73], [78, 59], [-38, 86], [52, 110],
]

export default function IntroScreen({ opening, onOpen, onFinish, buttonRef }) {
  return (
    <main className="cover-page" onAnimationEnd={event => {
      if (opening && event.animationName === 'open-letter') onFinish()
    }}>
      <div className="invitation">
        <div className="salutation">
          <Flourish />
          <h1>Untuk Ifa</h1>
          <p>Ada yang ingin kusampaikan, dari hati.</p>
        </div>
        <button ref={buttonRef} type="button" className="open-letter" onClick={opening ? undefined : onOpen}
          aria-disabled={opening}>
          <span className="stationery" aria-hidden="true">
            <span className="envelope">
              {opening && <>
                <span className="lining" />
                <span className="flap" />
                <span className="peek"><Flourish />Ifa sayang,</span>
                <span className="pocket" />
                <span className="seal-light" />
              </>}
            </span>
            {opening && petals.map(([x, y], i) => (
              <i key={i} className="opening-petal" style={{
                '--x': x + 'cqw', '--y': -y * .67 + 'cqw',
                '--spin': (x < 0 ? -1 : 1) * (170 + 21 * i) + 'deg',
                animationDelay: (330 + (i * 83) % 300) + 'ms',
              }} />
            ))}
          </span>
          <span className="primary-action"><Icon name="mail" />Buka Surat</span>
        </button>
      </div>
    </main>
  )
}
