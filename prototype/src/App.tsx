import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { cities, copy, frameNames, languageMode, languages, type City, type Lang, type Level } from './content'
import { Icon, MapDrawing, MountainScene } from './Illustration'
import StatusBar from './StatusBar'
import { KazakhstanCityMap } from './KazakhstanMap'

type Screen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
type Page = { screen: Screen; localeFrame?: Lang }
type Report = { category: string; comment: string; photo: File | null; exact: boolean }
type ButtonKind = 'primary' | 'secondary'

const screenLabels = ['Onboarding', 'Language', 'Consent', 'Air quality map', 'Health warning', 'Pollution report', 'Settings', 'Delete my data']
const alertLevels = [
  { value: '51', level: 'moderate' },
  { value: '101', level: 'sensitive' },
  { value: '151', level: 'unhealthy' },
] as const

function Brand() {
  return <span className="brand"><span className="brand-mark"><Icon name="leaf" size={19} /></span>EcoShagym</span>
}

function TopBar({ lang, onLanguage }: { lang: Lang; onLanguage: (id: Lang) => void }) {
  return (
    <header className="app-header">
      <Brand />
      <div className="top-languages" role="group" aria-label={copy[lang].language}>
        {languages.map(({ id, short, name }) => (
          <button key={id} type="button" lang={id} aria-label={name} aria-pressed={id === lang} onClick={() => onLanguage(id)}>{short}</button>
        ))}
      </div>
    </header>
  )
}

function Button({ children, kind = 'primary', onClick, form }: { children: ReactNode; kind?: ButtonKind; onClick?: () => void; form?: string }) {
  return <button type={form ? 'submit' : 'button'} form={form} className={`action action--${kind}`} onClick={onClick}>{children}</button>
}

function Back({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button className="back-button" type="button" onClick={onClick}><Icon name="back" size={17} />{children}</button>
}

function Switch({ label, description, value, onChange }: { label: string; description?: string; value: boolean; onChange: (value: boolean) => void }) {
  return (
    <button type="button" className="switch-row" role="switch" aria-checked={value} aria-label={description ? `${label}. ${description}` : undefined} onClick={() => onChange(!value)}>
      <span>{label}{description && <small>{description}</small>}</span>
      <span className="switch-track" aria-hidden="true"><span /></span>
    </button>
  )
}

function AqiChip({ aqi, level, lang, compact = false }: { aqi: number; level: Level; lang: Lang; compact?: boolean }) {
  return (
    <span className={`aqi-chip aqi--${level}${compact ? ' aqi-chip--compact' : ''}`}>
      <strong>{aqi}</strong><span>{copy[lang].levels[level]}</span>
    </span>
  )
}

function TextField({ label, value, onChange, onClear }: { label: string; value: string; onChange: (query: string) => void; onClear: string }) {
  return (
    <div className="search-field">
      <Icon name="search" size={19} />
      <input type="search" aria-label={label} placeholder={label} value={value} onChange={(event) => onChange(event.target.value)} />
      {value && <button type="button" aria-label={onClear} onClick={() => onChange('')}><Icon name="close" size={16} /></button>}
    </div>
  )
}

function SelectField({ id, children, displayValue, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { displayValue?: string }) {
  return <div className={`select-field${displayValue ? ' select-field--wrap' : ''}`}>
    {displayValue && <span aria-hidden="true">{displayValue}</span>}
    <select id={id} {...props}>{children}</select>
    <Icon name="down" size={17} />
  </div>
}

function LanguageChoices({ lang, onLanguage }: { lang?: Lang; onLanguage: (id: Lang) => void }) {
  return (
    <div className="language-choices">
      {languages.map(({ id, name }) => (
        <button key={id} type="button" lang={id} aria-pressed={lang ? id === lang : undefined} onClick={() => onLanguage(id)}>
          {name}<Icon name={lang === id ? 'check' : 'chevron'} size={17} />
        </button>
      ))}
    </div>
  )
}

function ScreenIndex({ page, go }: { page: Page; go: (screen: Screen, localeFrame?: Lang) => void }) {
  return (
    <nav className="frame-index" aria-label="Prototype frames">
      <p className="eyebrow rail-eyebrow"><span /> FRAME INDEX</p>
      <h2>Explore the app</h2>
      <p className="rail-intro">Jump to any screen, or follow the flow on the phone.</p>
      <div className="frame-list">
        {screenLabels.map((label, index) => {
          const screen = (index + 1) as Screen
          const active = page.screen === screen && !page.localeFrame
          return (
            <button key={label} type="button" aria-current={active ? 'step' : undefined} className="frame-item" onClick={() => go(screen, screen === 3 ? 'en' : undefined)}>
              <span className="frame-tag">S{screen}</span><span>{label}</span>{active && <Icon name="chevron" size={15} />}
            </button>
          )
        })}
      </div>
      <div className="localized-index">
        <p className="eyebrow rail-eyebrow">LOCALIZED FRAMES</p>
        {languages.filter(({ id }) => id !== 'en').map(({ id, name, short }) => (
          <button key={id} type="button" aria-current={page.localeFrame === id ? 'step' : undefined} className="frame-item" onClick={() => go(3, id)}>
            <span className="frame-tag">{short}</span><span lang={id}>{name}</span>{page.localeFrame === id && <Icon name="chevron" size={15} />}
          </button>
        ))}
      </div>
    </nav>
  )
}

function PrototypeDetails() {
  return (
    <aside className="prototype-details" aria-label="Prototype details">
      <p className="eyebrow rail-eyebrow">FIELD GUIDE</p>
      <h2>Air quality, made clear.</h2>
      <p className="rail-intro">A trilingual prototype for checking air quality and reporting pollution in Kazakhstan.</p>
      <div className="details-card">
        <div className="device-detail"><span className="device-icon"><Icon name="phone" size={19} /></span><div><strong>393 × 852</strong><span>iPhone 15 Pro</span></div></div>
        <div className="details-languages">{languages.map(({ id, short }) => <span lang={id} key={id}>{short}</span>)}</div>
      </div>
      <div className="scale-guide">
        <p className="eyebrow rail-eyebrow">DEMO AQI SCALE</p>
        <ul>
          {([
            [45, 'good'],
            [92, 'moderate'],
            [110, 'sensitive'],
            [156, 'unhealthy'],
          ] as const).map(([aqi, level]) => (
            <li key={level}><span className={`scale-number aqi--${level}`}>{aqi}</span><span>{copy.en.levels[level]}</span></li>
          ))}
        </ul>
      </div>
      <div className="rail-note"><Icon name="info" size={16} /><span>Sample readings only.<br />No live air quality data.</span></div>
    </aside>
  )
}

function CityMap({ lang, visible, selectCity }: { lang: Lang; visible: City[]; selectCity: (city: City) => void }) {
  return (
    <div className="map-panel" role="group" aria-label={copy[lang].mapLabel}>
      <MapDrawing />
      <span aria-hidden="true" className="map-region">{copy[lang].kazakhstan}</span>
      <span aria-hidden="true" className="compass">N<svg width="11" height="14" viewBox="0 0 11 14"><path d="M5.5 0 11 14l-5.5-3L0 14z" fill="currentColor" /></svg></span>
      {visible.map((item) => (
        <button key={item.id} type="button" className="map-marker" style={{ left: `${item.position[0]}%`, top: `${item.position[1]}%` }} aria-label={`${item.name[lang]}: ${item.aqi}, ${copy[lang].levels[item.level]}`} onClick={() => selectCity(item)}>
          <AqiChip aqi={item.aqi} level={item.level} lang={lang} compact />
        </button>
      ))}
    </div>
  )
}

function StepBadge({ icon, children }: { icon: 'globe' | 'shield' | 'check' | 'trash'; children?: ReactNode }) {
  return <div className="step-badge"><span><Icon name={icon} size={24} /></span>{children && <p className="eyebrow">{children}</p>}</div>
}

export default function App() {
  const [page, setPage] = useState<Page>({ screen: 1 })
  const [present, setPresent] = useState(false)
  const [slide, setSlide] = useState(0)
  const [lang, setLang] = useState<Lang>('en')
  const [city, setCity] = useState<City>(cities[0])
  const [query, setQuery] = useState('')
  const [policy, setPolicy] = useState(false)
  const [consent, setConsent] = useState({ location: false, statistics: false })
  const [consentDraft, setConsentDraft] = useState(consent)
  const [alert, setAlert] = useState('off')
  const [textSize, setTextSize] = useState(100)
  const [photoEnabled, setPhotoEnabled] = useState(false)
  const [exactLocation, setExactLocation] = useState(false)
  const [, setReports] = useState<Report[]>([])
  const [confirmation, setConfirmation] = useState<'sent' | 'deleted' | null>(null)
  const main = useRef<HTMLElement>(null)
  const focusNext = useRef(false)
  const focusAlert = useRef(false)
  const c = copy[lang]
  const { screen } = page
  const variant = `${frameNames[screen - 1]}_${languageMode[lang]}`
  const frameId = lang === 'kk' || page.localeFrame ? variant : frameNames[screen - 1]

  function go(next: Screen, localeFrame?: Lang) {
    if (localeFrame) setLang(localeFrame)
    if (next === 1) setSlide(0)
    if (next === 3) {
      setConsentDraft(consent)
      setPolicy(false)
    }
    if (next === 4 && screen !== 5) setQuery('')
    if (next === 6) {
      setPhotoEnabled(false)
      setExactLocation(false)
    }
    setConfirmation(null)
    focusNext.current = true
    setPage({ screen: next, localeFrame: localeFrame === 'en' ? undefined : localeFrame })
  }

  function changeLanguage(next: Lang) {
    setLang(next)
    if (screen === 3) setPage({ screen, localeFrame: next === 'en' ? undefined : next })
  }

  useEffect(() => {
    document.title = 'EcoShagym — Interactive prototype'
  }, [])

  useEffect(() => {
    if (!focusNext.current) return
    focusNext.current = false
    if (main.current) main.current.scrollTop = 0
    const target = main.current?.querySelector<HTMLElement>(focusAlert.current ? '#alert-level' : 'h1')
    target?.focus({ preventScroll: !focusAlert.current })
    focusAlert.current = false
  }, [page, slide, confirmation])

  useEffect(() => {
    if (!present) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) setPresent(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [present])

  function confirmConsent(accepted: boolean) {
    setConsent(accepted ? consentDraft : { location: false, statistics: false })
    go(4)
  }

  function selectCity(nextCity: City) {
    setCity(nextCity)
    go(5)
  }

  function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const file = form.get('photo')
    setReports((reports) => [...reports, { category: String(form.get('category')), comment: String(form.get('comment')), exact: exactLocation, photo: file instanceof File && file.size > 0 ? file : null }])
    focusNext.current = true
    setConfirmation('sent')
  }

  function deleteData() {
    const resetConsent = { location: false, statistics: false }
    setConsent(resetConsent)
    setConsentDraft(resetConsent)
    setReports([])
    setAlert('off')
    setTextSize(100)
    setQuery('')
    setCity(cities[0])
    setPhotoEnabled(false)
    setExactLocation(false)
    focusNext.current = true
    setConfirmation('deleted')
  }

  const title = (text: string, className = '') => <h1 id="screen-title" tabIndex={-1} className={className}>{text}</h1>
  let content: ReactNode
  let actions: ReactNode
  let split = false

  if (confirmation) {
    content = <>
      <StepBadge icon="check" />
      {title(confirmation === 'sent' ? c.sent : c.deleted)}
      {confirmation === 'sent' && <p className="lede">{c.demoReport}</p>}
    </>
    actions = <Button onClick={() => {
      if (confirmation === 'deleted') setLang('en')
      go(confirmation === 'sent' ? 4 : 2)
    }}>{confirmation === 'sent' ? c.toMap : c.continue}<Icon name="arrow" size={19} /></Button>
  } else if (screen === 1) {
    content = <>
      <div className="onboarding-meta"><p className="eyebrow">{c.getStarted}</p><span aria-label={`${c.slideCount} ${slide + 1} / ${c.onboarding.length}`}>0{slide + 1} <span>/</span> 0{c.onboarding.length}</span></div>
      <div className="onboarding-art">
        <MountainScene slide={slide} />
        {slide === 0 && <div className="scene-reading"><Icon name="wind" size={20} /><AqiChip aqi={45} level="good" lang={lang} /></div>}
      </div>
      <div className="slide-progress" aria-hidden="true">{c.onboarding.map((_, index) => <span key={index} className={index === slide ? 'current' : ''} />)}</div>
      {title(c.onboarding[slide][0], 'onboarding-title')}
      <p className="lede">{c.onboarding[slide][1]}</p>
    </>
    actions = <>
      <Button onClick={() => {
        if (slide === c.onboarding.length - 1) go(2)
        else {
          focusNext.current = true
          setSlide(slide + 1)
        }
      }}>{c.next}<Icon name="arrow" size={19} /></Button>
      <Button kind="secondary" onClick={() => go(2)}>{c.skip}</Button>
    </>
  } else if (screen === 2) {
    content = <>
      <StepBadge icon="globe">{c.preferences}</StepBadge>
      {title(c.chooseLanguage)}
      <p className="lede">{c.languageIntro}</p>
      <LanguageChoices onLanguage={(next) => { setLang(next); go(3, next === 'en' ? undefined : next) }} />
    </>
  } else if (screen === 3) {
    content = <>
      <StepBadge icon="shield">{c.privacy}</StepBadge>
      {title(c.consent)}
      <p className="lede">{c.consentIntro}</p>
      <div className="switch-group">
        <Switch label={c.location} value={consentDraft.location} onChange={(location) => setConsentDraft({ ...consentDraft, location })} />
        <Switch label={c.statistics} value={consentDraft.statistics} onChange={(statistics) => setConsentDraft({ ...consentDraft, statistics })} />
      </div>
      <a className="policy-link" href="#privacy-policy" aria-expanded={policy} aria-controls={policy ? 'privacy-policy' : undefined} onClick={(event) => { event.preventDefault(); setPolicy(!policy) }}>{policy ? c.closePolicy : c.policy}<Icon name={policy ? 'close' : 'arrow'} size={16} /></a>
      {policy && <p id="privacy-policy" className="info-box">{c.policyText}</p>}
    </>
    actions = <>
      <Button kind="secondary" onClick={() => confirmConsent(true)}>{c.accept}</Button>
      <Button kind="secondary" onClick={() => confirmConsent(false)}>{c.decline}</Button>
    </>
  } else if (screen === 4) {
    const normalized = query.trim().toLocaleLowerCase(lang)
    const filtered = cities.filter((item) => [item.name[lang], item.name.en].some((name) => name.toLocaleLowerCase(lang).includes(normalized)))
    content = <>
      {title(c.airQuality)}
      <TextField label={c.search} value={query} onChange={setQuery} onClear={c.clearSearch} />
      <KazakhstanCityMap lang={lang} visible={filtered} selectCity={selectCity} />
      <p className="demo-note"><Icon name="info" size={15} />{c.demo}</p>
      <h2 className="cities-heading">{c.cities}</h2>
      {filtered.length ? (
        <ul className="city-list">
          {filtered.map((item) => (
            <li key={item.id}><button type="button" className="city-row" onClick={() => selectCity(item)}>
              <span className="city-name">{item.name[lang]}</span><AqiChip aqi={item.aqi} level={item.level} lang={lang} /><Icon name="chevron" size={15} />
            </button></li>
          ))}
        </ul>
      ) : <p className="info-box">{c.noCities}</p>}
    </>
    split = true
    actions = <>
      <Button onClick={() => go(6)}><Icon name="report" size={17} />{c.report}</Button>
      <Button kind="secondary" onClick={() => go(7)}><Icon name="settings" size={17} />{c.settings}</Button>
    </>
  } else if (screen === 5) {
    content = <>
      <Back onClick={() => go(4)}>{c.back}</Back>
      <p className="eyebrow section-label">{c.health}</p>
      {title(city.name[lang])}
      <div className="advice-card">
        <AqiChip aqi={city.aqi} level={city.level} lang={lang} />
        <p>{c.advice[city.level]}</p>
      </div>
      <p className="demo-note"><Icon name="info" size={15} />{c.demo}</p>
      <div className="info-box icon-info"><Icon name="bell" size={21} /><p>{c.alertNudge}</p></div>
    </>
    actions = <>
      <Button onClick={() => { focusAlert.current = true; go(7) }}>{c.setAlert}</Button>
      <Button kind="secondary" onClick={() => go(4)}>{c.notNow}</Button>
    </>
  } else if (screen === 6) {
    content = <>
      <Back onClick={() => go(4)}>{c.back}</Back>
      {title(c.reportHeading)}
      <p className="lede">{c.reportIntro}</p>
      <p className="info-box mt-3">
        <strong>{c.recipient}:</strong> {c.reportRecipient}
        <small className="mt-1 block">{c.demoRecipientNote}</small>
      </p>
      <form id="report-form" className="app-form" onSubmit={submitReport}>
        <div className="form-field">
          <label htmlFor="report-category">{c.category}</label>
          <SelectField id="report-category" name="category" required defaultValue="">
            <option disabled value="">{c.chooseCategory}</option>
            {c.categories.map((category, index) => <option key={index} value={index}>{category}</option>)}
          </SelectField>
        </div>
        <div className="switch-group">
          <Switch label={c.photo} value={photoEnabled} onChange={setPhotoEnabled} />
          {photoEnabled && <div className="photo-field"><label htmlFor="report-photo">{c.photoFile}</label><input type="file" id="report-photo" name="photo" accept="image/*" /></div>}
          <Switch label={c.exact} description={c.approximate} value={exactLocation} onChange={setExactLocation} />
        </div>
        <div className="form-field">
          <label htmlFor="report-comment">{c.comment}</label>
          <textarea id="report-comment" name="comment" rows={3} placeholder={c.commentPlaceholder} />
        </div>
      </form>
    </>
    actions = <Button form="report-form">{c.send}<Icon name="arrow" size={19} /></Button>
  } else if (screen === 7) {
    const selectedLevel = alertLevels.find(({ value }) => value === alert)
    content = <>
      <Back onClick={() => go(4)}>{c.back}</Back>
      {title(c.settings)}
      <div className="settings-fields">
        <section aria-labelledby="settings-privacy">
          <h2 id="settings-privacy">{c.privacySettings}</h2>
          <div className="switch-group">
            <Switch label={c.locationSetting} value={consent.location} onChange={(location) => setConsent((current) => ({ ...current, location }))} />
            <Switch label={c.statisticsSetting} value={consent.statistics} onChange={(statistics) => setConsent((current) => ({ ...current, statistics }))} />
          </div>
        </section>
        <section aria-labelledby="settings-language">
          <h2 id="settings-language">{c.language}</h2>
          <LanguageChoices lang={lang} onLanguage={changeLanguage} />
        </section>
        <div className="form-field">
          <label htmlFor="alert-level">{c.alertLevel}</label>
          <SelectField id="alert-level" value={alert} displayValue={selectedLevel ? `${alert} · ${c.levels[selectedLevel.level]}` : c.off} aria-describedby="alert-help" onChange={(event) => setAlert(event.target.value)}>
            <option value="off">{c.off}</option>
            {alertLevels.map(({ value, level }) => <option key={value} value={value}>{value} · {c.levels[level]}</option>)}
          </SelectField>
          <p className="field-help" id="alert-help">{c.alertHelp}</p>
        </div>
        <div className="form-field">
          <div className="slider-label"><label htmlFor="text-size">{c.textSize}</label><output htmlFor="text-size">{textSize}%</output></div>
          <input className="text-slider" id="text-size" type="range" min="100" max="200" step="10" value={textSize} aria-valuetext={`${textSize}%`} onChange={(event) => setTextSize(Number(event.target.value))} />
          <div className="range-labels" aria-hidden="true"><span>100%</span><span>200%</span></div>
        </div>
      </div>
    </>
    actions = <Button kind="secondary" onClick={() => go(8)}><Icon name="trash" size={18} />{c.deleteData}</Button>
  } else {
    content = <>
      <StepBadge icon="trash">{c.privacy}</StepBadge>
      {title(c.deleteData)}
      <p className="lede">{c.deleteIntro}</p>
    </>
    actions = <>
      <Button kind="secondary" onClick={deleteData}>{c.deleteConfirm}</Button>
      <Button kind="secondary" onClick={() => go(7)}>{c.cancel}</Button>
    </>
  }

  return (
    <div className={`workspace${present ? ' workspace--present' : ''}`}>
      <header className="workspace-header">
        <div className="workspace-brand"><Brand /><span className="workspace-divider" /><span>Interactive prototype</span></div>
        <button type="button" className="present-button" aria-pressed={present} onClick={() => setPresent(!present)}><Icon name={present ? 'close' : 'expand'} size={18} />{present ? 'Exit present' : 'Present'}</button>
      </header>
      <div className="workspace-stage">
        {!present && <ScreenIndex page={page} go={go} />}
        <section className="mobile-frame" style={{ '--text-scale': textSize / 100 } as CSSProperties} id={frameId} data-frame={frameId} data-variant={variant} lang={lang} aria-labelledby="screen-title">
          <div className="app-top">
            <StatusBar />
            <TopBar lang={lang} onLanguage={changeLanguage} />
          </div>
          <main ref={main} key={`${screen}-${confirmation ?? ''}`} className={`screen-content screen-content--${screen}${confirmation ? ' screen-content--confirmation' : ''}`}>
            {content}
          </main>
          {actions && <footer className={`app-actions${split ? ' app-actions--split' : ''}`}>{actions}</footer>}
          <div className="home-area" aria-hidden="true" />
        </section>
        {!present && <PrototypeDetails />}
      </div>
    </div>
  )
}
