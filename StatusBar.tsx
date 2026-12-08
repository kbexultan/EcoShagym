export default function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <div className="status-bar__side">9:41</div>
      <div className="status-bar__island" />
      <div className="status-bar__side">
        <svg width="19" height="14" viewBox="0 0 19 14" fill="currentColor">
          <rect x="0" y="9" width="3.5" height="5" rx="1" />
          <rect x="5" y="6" width="3.5" height="8" rx="1" />
          <rect x="10" y="3" width="3.5" height="11" rx="1" />
          <rect x="15" width="3.5" height="14" rx="1" />
        </svg>
        <svg width="17" height="14" viewBox="0 0 17 14" fill="none">
          <path d="M1 4a11.7 11.7 0 0 1 15 0M3.5 7a7.8 7.8 0 0 1 10 0M6 10a3.9 3.9 0 0 1 5 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="8.5" cy="13" r="1" fill="currentColor" />
        </svg>
        <svg width="28" height="14" viewBox="0 0 28 14" fill="none">
          <rect x=".6" y="1.6" width="24" height="10.8" rx="3" stroke="currentColor" strokeOpacity=".45" />
          <rect x="2.4" y="3.4" width="20.4" height="7.2" rx="1.5" fill="currentColor" />
          <path d="M26 5v4a2.15 2.15 0 0 0 0-4Z" fill="currentColor" fillOpacity=".45" />
        </svg>
      </div>
    </div>
  )
}
