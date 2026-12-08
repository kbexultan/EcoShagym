import { useId } from 'react'

const paths = {
  leaf: <><path d="M19 4c-6.8.1-12 2.1-12 8a5 5 0 0 0 5 5c5.9 0 7.9-5.2 8-12a1 1 0 0 0-1-1Z"/><path d="M4 20 14 10"/></>,
  arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
  back: <><path d="M20 12H5"/><path d="m11 18-6-6 6-6"/></>,
  chevron: <path d="m9 6 6 6-6 6"/>,
  down: <path d="m6 9 6 6 6-6"/>,
  expand: <><path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/><path d="m10 11 5 3-5 3z" fill="currentColor" stroke="none" transform="translate(0 -2)"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></>,
  shield: <><path d="M12 22s7-3 7-9V6l-7-3-7 3v7c0 6 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/></>,
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></>,
  wind: <><path d="M3 8h12a2 2 0 1 0-2-2M3 12h16a2 2 0 1 1-2 2M3 16h8a2 2 0 1 1-2 2"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-2 8-2 8h16s-2-1-2-8m-8 12a2 2 0 0 0 4 0"/></>,
  phone: <><rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M11 18.5h2"/></>,
  search: <><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
  settings: <><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.4" fill="white"/><circle cx="15" cy="17" r="2.4" fill="white"/></>,
  report: <><path d="M19 14a2 2 0 0 1-2 2H9l-4 4V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/><path d="M9 8h6m-6 4h4"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5m4-5v5"/></>,
}

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

export function MountainScene({ slide }: { slide: number }) {
  const grid = useId()
  const wash = useId()
  return (
    <svg className="mountain-scene" viewBox="0 0 316 241" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <defs>
        <pattern id={grid} width="19" height="19" patternUnits="userSpaceOnUse">
          <path d="M19 0H0v19" stroke="#709075" strokeOpacity=".22" strokeWidth=".65" />
        </pattern>
        <linearGradient id={wash} x1="158" y1="0" x2="158" y2="241" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EEF3DF"/><stop offset="1" stopColor="#D4E4C8"/>
        </linearGradient>
      </defs>
      <path fill={`url(#${wash})`} d="M0 0h316v241H0z"/>
      <path fill={`url(#${grid})`} d="M0 0h316v241H0z"/>
      <g stroke="#A9BE9B" strokeWidth=".9" opacity=".85">
        <path d="M-21 94C9 61 47 78 69 55 94 29 52 20 69-5m-81 85C14 55 41 67 56 48 67 34 42 20 50-4M-16 65c25-25 49-10 61-25 6-8-13-19-13-43M-16 47c26-21 37-12 47-20 6-5-8-14-9-29M-15 30C9 15 22 21 13-3"/>
        <path d="M232-11c-21 28 12 43 32 39 27-6 33 10 24 25-12 21 11 38 41 39M247-8c-14 23 8 29 21 27 29-5 41 13 30 34-7 14 10 27 29 27m-65-87c-12 18 8 15 22 16 26 3 39 23 27 43-3 7 1 13 15 16m-49-73c31 2 54 16 53 31"/>
      </g>
      <circle cx="163" cy="91" r="52" fill="#F7F4CB" fillOpacity=".78"/>
      <circle cx="163" cy="91" r="63" stroke="#8DA681" strokeWidth=".9" strokeDasharray="2 5"/>
      <path d="M0 178l30-26 18 11 40-42 13 8 36-47 14 10 14 20 13-8 26 40 11-9 41 24 20-12 40 26v68H0z" fill="#AAC6A7"/>
      <path d="m89 121 12 8 36-47 14 10 14 20 13-8 26 40-25-19-11 3-18-14-12-17-15 24-16 4-17 19-12 2z" fill="#F5F8E9"/>
      <path d="m0 186 30-34 18 11 40-42 13 8-14 16-13 7-13 18-16 2-24 29L0 209zm136-103 13 9 15 20 14-8 26 40-5 14-21-12-12-16-15-8-9-22zm82 52 38 24 20-12 40 26v32l-42-20-14 2-23-15z" fill="#7B9F83"/>
      <path d="m0 200 38-7 36 6 37-18 31-7 28-15 28 6 21 5 24 17 23-5 50 18v41H0z" fill="#88AD8D"/>
      <path d="M0 224c72-14 105 9 172-22 71-33 106-7 144 3v36H0z" fill="#587F66"/>
      <path d="M0 220c82-12 107 10 173-20 70-32 102-8 143 4m-43 37c-15-15-45-19-92-9l-37 9m-102 0c40-15 75-16 109-18 27-2 48-18 71-20 35-4 57 9 94 17" stroke="#D3E4C8" strokeWidth="1" strokeOpacity=".7"/>
      <path d="M38 100h44a6 6 0 1 0-6-6m-23 16h56m112-19h29a5 5 0 1 1-5 5m-16-14h39" stroke="#5B8062" strokeWidth="1.4" strokeLinecap="round" opacity=".78"/>
      <g transform={slide === 0 ? 'translate(242 79)' : 'translate(235 78)'}>
        <circle cx="16" cy="16" r="34" fill="#F6FAEF" fillOpacity=".65"/>
        <circle cx="16" cy="16" r="29" stroke="#78927A" strokeDasharray="2 3"/>
        <circle cx="16" cy="16" r="21" fill="#1B5E20"/>
        <g stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" transform="translate(4 4)">
          {slide === 0 && <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></>}
          {slide === 1 && paths.bell}
          {slide === 2 && paths.report}
        </g>
      </g>
      <path d="M16 17h11m-5.5-5.5v11M291 221h10m-5-5v10" stroke="#657F60" strokeWidth="1.15" strokeLinecap="round"/>
    </svg>
  )
}

export function MapDrawing() {
  const grid = useId()
  return (
    <svg className="map-drawing" viewBox="0 0 316 190" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <defs>
        <pattern id={grid} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0v20" stroke="#AEBFAB" strokeOpacity=".32" strokeWidth=".7"/>
        </pattern>
      </defs>
      <path fill="#EEF1E6" d="M0 0h316v190H0z"/>
      <path fill={`url(#${grid})`} d="M0 0h316v190H0z"/>
    </svg>
  )
}
