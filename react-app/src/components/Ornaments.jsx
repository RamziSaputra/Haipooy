const symbols = {
  mail: <><rect x="2.25" y="4.75" width="19.5" height="14.5" rx="2.7" /><path d="m3 6.4 7.4 5.7a2.6 2.6 0 0 0 3.2 0L21 6.4" /></>,
  music: <><path d="M9 17.5V5l12-2v12.4M9 9l12-2" /><ellipse cx="6" cy="18" rx="3" ry="2.4" /><ellipse cx="18" cy="15.7" rx="3" ry="2.4" /></>,
  pause: <path d="M8.5 5v14M15.5 5v14" strokeWidth="3.2" />,
  next: <path d="m9 5 7 7-7 7" />,
  prev: <path d="m15 5-7 7 7 7" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  adjust: <><path d="M3 7h3m4 0h11M3 17h11m4 0h3" /><circle cx="8" cy="7" r="2" /><circle cx="16" cy="17" r="2" /></>,
}

export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {symbols[name]}
    </svg>
  )
}

export function Heart() {
  return (
    <svg className="heart" viewBox="0 0 47 39" fill="none" aria-hidden="true">
      <path d="M29 36C22 30 6 21 5 11 3.8 2.2 14-2.8 23 15 28-1 41-2 41 9c0 9-11 19-20 25"
        stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 158 36" fill="currentColor" aria-hidden="true">
      {[false, true].map(mirror => (
        <g key={String(mirror)} transform={mirror ? 'translate(158) scale(-1 1)' : undefined}>
          <path d="M66 18C45 23 34 24 9 15" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M56 20Q48 6 38 8q6 10 18 12m-16 2Q31 11 23 11q5 8 17 11m-14-2Q12 7 7 12q7 6 19 8m23 2Q39 32 28 29q9-6 21-7m-19-1Q18 27 14 24q4-4 16-3" />
          <circle cx="3.5" cy="14" r="1.5" />
        </g>
      ))}
      <path d="M79 26c-3-3-10-8-10-13a5.4 5.4 0 0 1 10-2 5.4 5.4 0 0 1 10 2c0 5-7 10-10 13" />
    </svg>
  )
}
