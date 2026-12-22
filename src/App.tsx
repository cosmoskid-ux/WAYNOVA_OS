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
          <header className="environment-top">
            <button className="back-to-tiles" onClick={() => { setDepartmentOpen(false); setTilesVisible(false) }}><ArrowLeft size={16}/> <span>WAYNOVA</span></button>
            <span className="environment-status"><i /> INTELLIGENCE SPACE</span>
            <button className="close-environment" onClick={() => { setDepartmentOpen(false); setTilesVisible(false) }} aria-label="Return to home"><X size={18}/></button>
          </header>
          <section className="intelligence-conversation">
            <div className="intelligence-glow"/>
            <div className="intelligence-welcome">
              <div className="intelligence-mark"><BrainCircuit size={30}/><span/></div>
              <p className="intelligence-eyebrow">WAYNOVA · INTELLIGENCE CORE</p>
              <h1>Your space to think bigger.</h1>
              <p className="intelligence-description">A place for questions, ideas, research and meaningful work.</p>
              <div className="intelligence-capabilities">
                <span><Sparkles size={13}/> REASON</span>
                <span><Compass size={13}/> EXPLORE</span>
                <span><BookOpen size={13}/> LEARN</span>
              </div>
            </div>
          </section>
          <section className="intelligence-input-area">
            <div className="intelligence-connection"><span/> INTERFACE PREVIEW <b>AI NOT CONNECTED</b></div>
            <form className="intelligence-prompt" onSubmit={submitCommand}>
              <input value={command} onChange={(event) => setCommand(event.target.value)} placeholder="Ask WAYNOVA anything…" aria-label="Write a message to WAYNOVA"/>
              <button type="button" className="voice-button" aria-label="Voice input coming later"><Mic size={17}/></button>
              <button type="submit" className="send-button" aria-label="Send message"><Send size={16}/></button>
            </form>
            {notice && <p className="intelligence-notice"><Activity size={13}/>{notice}</p>}
            <p className="intelligence-disclaimer">Your intelligence environment is taking shape. AI and memory connections come later.</p>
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
