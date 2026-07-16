const SPARKLES = [
  { top: '12%', left: '6%', size: 10, color: '#ff8ac5', dur: '6s', delay: '0s' },
  { top: '24%', left: '92%', size: 7, color: '#e8b04b', dur: '7s', delay: '1.2s' },
  { top: '41%', left: '4%', size: 8, color: '#ff7a45', dur: '5.5s', delay: '0.6s' },
  { top: '55%', left: '95%', size: 11, color: '#ff8ac5', dur: '8s', delay: '2s' },
  { top: '68%', left: '8%', size: 6, color: '#e8b04b', dur: '6.5s', delay: '0.3s' },
  { top: '82%', left: '90%', size: 9, color: '#ff8ac5', dur: '7.5s', delay: '1.6s' },
  { top: '93%', left: '12%', size: 7, color: '#ff7a45', dur: '6s', delay: '0.9s' },
]

// Tiny hearts drifting slowly up the page. Negative delays keep the field
// populated from the first paint instead of everything starting at the bottom.
const HEARTS = [
  { left: '8%', size: 9, color: '#ff8ac5', o: 0.18, dur: '26s', delay: '-4s', sway: '5s' },
  { left: '21%', size: 12, color: '#ff2e93', o: 0.12, dur: '32s', delay: '-18s', sway: '6.5s' },
  { left: '38%', size: 8, color: '#ffb8d9', o: 0.2, dur: '24s', delay: '-10s', sway: '4.5s' },
  { left: '52%', size: 10, color: '#ff8ac5', o: 0.14, dur: '30s', delay: '-25s', sway: '5.5s' },
  { left: '67%', size: 8, color: '#ff7a45', o: 0.13, dur: '28s', delay: '-7s', sway: '6s' },
  { left: '81%', size: 13, color: '#ff8ac5', o: 0.11, dur: '34s', delay: '-15s', sway: '7s' },
  { left: '93%', size: 9, color: '#ff2e93', o: 0.16, dur: '27s', delay: '-21s', sway: '5s' },
]

const HEART_D =
  'M12 21 C5 16 1.5 11.5 1.5 7.5 C1.5 4 4 2 6.6 2 C8.8 2 10.6 3.2 12 5 C13.4 3.2 15.2 2 17.4 2 C20 2 22.5 4 22.5 7.5 C22.5 11.5 19 16 12 21 Z'

// A fixed, ultra-soft ambient layer: sparkle dots plus small hearts floating up.
export function PageSparkles() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {SPARKLES.map((s, i) => (
        <span
          key={`s${i}`}
          className="floaty absolute rounded-full blur-[1px]"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            opacity: 0.22,
            animationDuration: s.dur,
            animationDelay: s.delay,
          }}
        />
      ))}
      {HEARTS.map((h, i) => (
        <span
          key={`h${i}`}
          className="heart-rise absolute top-0"
          style={{
            left: h.left,
            ['--o' as string]: h.o,
            ['--dur' as string]: h.dur,
            ['--delay' as string]: h.delay,
          }}
        >
          <span className="heart-sway" style={{ ['--sway' as string]: h.sway }}>
            <svg width={h.size} height={h.size} viewBox="0 0 24 23" fill={h.color}>
              <path d={HEART_D} />
            </svg>
          </span>
        </span>
      ))}
    </div>
  )
}
