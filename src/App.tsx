import { useState, type FormEvent, type CSSProperties } from 'react'
import { Activity, BookOpen, Boxes, BrainCircuit, Compass, Cpu, Globe2, Layers3, Mic, Search, Send, Settings2, ShieldCheck, Sparkles, Workflow, ArrowLeft, X } from 'lucide-react'
import OrbitalScene from './components/OrbitalScene'
import SpatialStudio from './components/SpatialStudio'

const modules = [
  { name: 'Intelligence Core', detail: 'Reasoning & orchestration', icon: BrainCircuit },
  { name: 'Notebook', detail: 'Memory & knowledge', icon: BookOpen },
  { name: 'Research', detail: 'Discover & verify', icon: Compass },
  { name: 'Creation Studio', detail: 'Make something new', icon: Sparkles },
  { name: 'Automation', detail: 'Workflows & actions', icon: Workflow },
  { name: 'Spatial Studio', detail: 'Interactive 3D space', icon: Boxes },
  { name: 'Earth Intelligence', detail: 'Our world, explored', icon: Globe2 },
  { name: 'Control Centre', detail: 'System overview', icon: Settings2 },
]

export default function App() {
  const [tilesVisible, setTilesVisible] = useState(false)
  const [activeModule, setActiveModule] = useState<(typeof modules)[number]>(modules[0])
  const [departmentOpen, setDepartmentOpen] = useState(false)
  const [command, setCommand] = useState('')
  const [notice, setNotice] = useState('')

  function submitCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!command.trim()) return
    setNotice('Command received by the interface. The Intelligence Core is not connected yet.')
    setCommand('')
  }

  if (departmentOpen && (activeModule.name === 'Spatial Studio' || activeModule.name === 'Earth Intelligence')) {
    return <SpatialStudio onClose={() => { setDepartmentOpen(false); setTilesVisible(false) }} />
  }

  if (departmentOpen && activeModule.name === 'Intelligence Core') {
    return (
      <main className="waynova department-mode intelligence-mode">
        <div className="department-screen intelligence-screen">
          <header className="environment-top intelligence-topbar">
            <button className="back-to-tiles" onClick={() => { setDepartmentOpen(false); setTilesVisible(false) }}><ArrowLeft size={16}/> <span>WAYNOVA</span></button>
            <span className="environment-status"><i /> INTELLIGENCE NETWORK · ONLINE</span>
            <button className="close-environment" onClick={() => { setDepartmentOpen(false); setTilesVisible(false) }} aria-label="Return to home"><X size={18}/></button>
          </header>
          <section className="intelligence-map" aria-label="WAYNOVA connected intelligence systems">
            <svg className="intelligence-links" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <filter id="link-glow"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                <linearGradient id="energy-flow" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#6b8cff"/><stop offset="50%" stopColor="#8be5ff"/><stop offset="100%" stopColor="#c2a7ff"/></linearGradient>
              </defs>
              <g className="link-lines">
                <path d="M500 300 C410 245 285 155 166 100 M500 300 C500 245 500 165 500 100 M500 300 C590 245 715 155 833 100 M500 300 C390 300 270 300 166 300 M500 300 C610 300 730 300 833 300 M500 300 C410 355 285 445 166 500 M500 300 C500 355 500 435 500 500 M500 300 C590 355 715 445 833 500"/>
              </g>
              <g className="energy-streams" filter="url(#link-glow)">
                <path d="M500 300 C410 245 285 155 166 100 M500 300 C500 245 500 165 500 100 M500 300 C590 245 715 155 833 100 M500 300 C390 300 270 300 166 300 M500 300 C610 300 730 300 833 300 M500 300 C410 355 285 445 166 500 M500 300 C500 355 500 435 500 500 M500 300 C590 355 715 445 833 500"/>
              </g>
              <g className="link-nodes">
                <circle cx="166" cy="100" r="5"/><circle cx="500" cy="100" r="5"/><circle cx="833" cy="100" r="5"/>
                <circle cx="166" cy="300" r="5"/><circle cx="833" cy="300" r="5"/>
                <circle cx="166" cy="500" r="5"/><circle cx="500" cy="500" r="5"/><circle cx="833" cy="500" r="5"/>
              </g>
            </svg>
            <div className="intelligence-node-grid">
              {modules.slice(1).map(({ name, detail, icon: Icon }, index) => (
                <button key={name} className={`intelligence-node node-${index + 1}`} onClick={() => { setActiveModule(modules[index + 1]); setDepartmentOpen(true) }}>
                  <span className="intelligence-node-icon"><Icon size={18}/></span>
                  <span className="intelligence-node-copy"><b>{name}</b><small>{detail}</small></span>
                  <span className="intelligence-node-state">CONNECTED</span>
                </button>
              ))}
              <div className="intelligence-hub">
                <div className="intelligence-hub-orb"><OrbitalScene/></div>
                <span className="intelligence-hub-label">WAYNOVA</span>
                <b>INTELLIGENCE CORE</b>
                <small>Central orchestration</small>
              </div>
            </div>
            <div className="intelligence-map-caption"><span/> SYSTEMS MAP <i>8 DOMAINS · 1 CORE</i></div>
          </section>
          <section className="intelligence-input-area">
            <div className="intelligence-connection"><span/> OPERATOR CONSOLE <b>AI CONNECTION COMING LATER</b></div>
            <form className="intelligence-prompt" onSubmit={submitCommand}>
              <input value={command} onChange={(event) => setCommand(event.target.value)} placeholder="Give WAYNOVA a task, question or idea…" aria-label="Write a command to WAYNOVA"/>
              <button type="button" className="voice-button" aria-label="Voice input coming later"><Mic size={17}/></button>
              <button type="submit" className="send-button" aria-label="Send command"><Send size={16}/></button>
            </form>
            {notice && <p className="intelligence-notice"><Activity size={13}/>{notice}</p>}
          </section>
        </div>
      </main>
    )
  }

  if (departmentOpen) {
    const DepartmentIcon = activeModule.icon
    return (
      <main className="waynova department-mode">
        <div className="department-screen">
          <header className="environment-top">
            <button className="back-to-tiles" onClick={() => { setDepartmentOpen(false); setTilesVisible(true) }}><ArrowLeft size={16}/> <span>WAYNOVA</span></button>
            <span className="environment-status"><i /> DEPARTMENT WORKSPACE</span>
            <button className="close-environment" onClick={() => { setDepartmentOpen(false); setTilesVisible(false) }} aria-label="Return to core"><X size={18}/></button>
          </header>
          <section className="department-workspace">
            <div className="department-orb"><OrbitalScene /></div>
            <div className="department-card">
              <span className="department-icon"><DepartmentIcon size={25}/></span>
              <p className="department-eyebrow">WAYNOVA DEPARTMENT</p>
              <h1>{activeModule.name}</h1>
              <p>{activeModule.detail}</p>
              <div className="department-divider"/>
              <span className="department-status">WORKSPACE FOUNDATION</span>
              <small>This department's tools and integrations will be connected as its capabilities are implemented.</small>
            </div>
          </section>
          <section className="interaction-dock">
            <div className="dock-heading"><span>{activeModule.name}</span><small>READY FOR INPUT</small></div>
            <form className="command-box" onSubmit={submitCommand}>
              <span className="command-symbol"><Search size={17}/></span>
              <input value={command} onChange={(event) => setCommand(event.target.value)} placeholder="Give WAYNOVA a task, question or idea…" aria-label="Enter a command"/>
              <button type="button" className="voice-button" aria-label="Voice input not connected"><Mic size={17}/></button>
              <button type="submit" className="send-button" aria-label="Submit command"><Send size={16}/></button>
            </form>
            {notice && <p className="notice"><Activity size={14}/>{notice}</p>}
            <div className="dock-footer"><span><ShieldCheck size={13}/> PRIVATE OPERATOR SPACE</span><span><Cpu size={13}/> THREE.JS · WEBGL</span><span><Layers3 size={13}/> MODULAR ENVIRONMENT</span></div>
          </section>
        </div>
      </main>
    )
  }

  return (
    <main className="waynova home-mode" onClick={() => setTilesVisible((visible) => !visible)}>
      <div className={tilesVisible ? 'home-screen tiles-visible' : 'home-screen'}>
        <button className="home-core" onClick={(event) => { event.stopPropagation(); setActiveModule(modules[0]); setDepartmentOpen(true); setTilesVisible(false) }} aria-label="Open Intelligence Space">
          <span className="entry-aura"/>
          <OrbitalScene/>
        </button>
        <div className="home-tiles" aria-hidden={!tilesVisible}>
          {modules.map(({ name, detail, icon: Icon }, index) => (
            <button
              key={name}
              className="home-tile"
              style={{ '--tile-index': index } as CSSProperties}
              tabIndex={tilesVisible ? 0 : -1}
              onClick={(event) => {
                event.stopPropagation()
                setActiveModule(modules[index])
                setDepartmentOpen(true)
                setTilesVisible(false)
              }}
            >
              <span className="panel-icon"><Icon size={18}/></span>
              <span className="panel-copy"><b>{name}</b><small>{detail}</small></span>
            </button>
          ))}
        </div>
        <span className="home-hint" aria-live="polite">{tilesVisible ? 'TAP ANYWHERE TO HIDE' : ''}</span>
      </div>
    </main>
  )
}
