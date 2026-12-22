import { useState, type FormEvent } from 'react'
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
    return <SpatialStudio onClose={() => { setDepartmentOpen(false) }} />
  }

  if (departmentOpen && activeModule.name === 'Intelligence Core') {
    return (
      <main className="waynova department-mode intelligence-mode">
        <div className="department-screen intelligence-screen">
          <header className="environment-top intelligence-topbar">
            <button className="back-to-tiles" onClick={() => { setDepartmentOpen(false) }}><ArrowLeft size={16}/> <span>WAYNOVA</span></button>
            <span className="environment-status"><i /> INTELLIGENCE NETWORK · ONLINE</span>
            <button className="close-environment" onClick={() => { setDepartmentOpen(false) }} aria-label="Return to home"><X size={18}/></button>
          </header>
          <section className="intelligence-map" aria-label="WAYNOVA connected intelligence systems">
            <svg className="intelligence-links" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="energy-flow" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#6b8cff"/><stop offset="50%" stopColor="#8be5ff"/><stop offset="100%" stopColor="#c2a7ff"/></linearGradient>
              </defs>
              <g className="link-lines">
                <path d="M500 300 C410 245 285 155 166 100 M500 300 C500 245 500 165 500 100 M500 300 C590 245 715 155 833 100 M500 300 C390 300 270 300 166 300 M500 300 C610 300 730 300 833 300 M500 300 C410 355 285 445 166 500 M500 300 C500 355 500 435 500 500 M500 300 C590 355 715 445 833 500"/>
              </g>
              <g className="energy-streams">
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
            <button className="back-to-tiles" onClick={() => { setDepartmentOpen(false) }}><ArrowLeft size={16}/> <span>WAYNOVA</span></button>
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
    <main className="waynova home-mode">
      <div className="home-screen command-launchpad">
        <header className="launchpad-topbar">
          <div className="launchpad-brand"><span className="launchpad-brand-mark"/> WAYNOVA <small>OPERATING SYSTEM</small></div>
          <div className="launchpad-status"><i/> SYSTEM READY <span>·</span> CORE STANDBY</div>
        </header>

        <section className="launchpad-hero">
          <div className="launchpad-orb-wrap">
            <span className="launchpad-orbit launchpad-orbit-one"/>
            <span className="launchpad-orbit launchpad-orbit-two"/>
            <button className="home-core launchpad-core" onClick={() => { setActiveModule(modules[0]); setDepartmentOpen(true) }} aria-label="Open Intelligence Space">
              <span className="entry-aura"/>
              <OrbitalScene/>
            </button>
          </div>
          <p className="launchpad-eyebrow">YOUR PERSONAL INTELLIGENCE ENVIRONMENT</p>
          <h1>Think beyond limits.</h1>
          <p className="launchpad-subtitle">One core. Many possibilities. Your world starts here.</p>
          <button className="launchpad-enter" onClick={() => { setActiveModule(modules[0]); setDepartmentOpen(true) }}>
            ENTER INTELLIGENCE SPACE <ArrowLeft size={14}/>
          </button>
        </section>

        <section className="launchpad-bottom">
          <div className="launchpad-activity">
            <span className="launchpad-section-label"><Activity size={13}/> RECENT ACTIVITY</span>
            <span className="launchpad-empty">No activity yet <i/> Your workspace is clear.</span>
          </div>
          <form className="launchpad-command" onSubmit={submitCommand}>
            <span className="launchpad-command-mark"><Sparkles size={16}/></span>
            <input value={command} onChange={(event) => setCommand(event.target.value)} placeholder="Give WAYNOVA a command…" aria-label="Give WAYNOVA a command"/>
            <button type="submit" aria-label="Send command"><Send size={16}/></button>
          </form>
          {notice && <p className="launchpad-notice"><Activity size={13}/>{notice}</p>}
        </section>
        <div className="launchpad-footer"><span>WAYNOVA DIGITAL</span><span>BUILT FOR CURIOSITY <b>✦</b></span></div>
      </div>
    </main>
  )
}
