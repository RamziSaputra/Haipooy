// Keep a small, stable set of petals. Only transform and opacity change in flight.
const petals = [
  [9, 17, 7, 21], [23, 20, 16, 16], [32, 24, 6, 22], [72, 21, 13, 18],
  [83, 23, 3, 24], [92, 18, 10, 15], [39, 26, 23, 14], [64, 21, 2, 18],
  [16, 24, 21, 18], [77, 28, 22, 15], [28, 20, 10, 14], [59, 25, 15, 12],
]

export default function PetalsBackground() {
  return (
    <div className="petals" aria-hidden="true">
      {petals.map(([left, seconds, delay, size], i) => (
        <i key={left} style={{
          left: left + '%', width: size, animationDuration: seconds + 's',
          animationDelay: -delay + 's', '--drift': i % 2 ? '5vw' : '-5vw',
        }} />
      ))}
    </div>
  )
}
