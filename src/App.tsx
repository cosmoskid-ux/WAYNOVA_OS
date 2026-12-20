import { useState, type FormEvent } from 'react'
import {
  Activity, ArrowUpRight, BookOpen, Boxes, BrainCircuit, CalendarDays,
  ChevronRight, Command, Compass, Cpu, Database, Globe2, Layers3,
  Mic, Plus, Search, Send, Settings2, ShieldCheck, Sparkles, Workflow,
} from 'lucide-react'
import OrbitalScene from './components/OrbitalScene'

const modules = [
  { name: 'Intelligence Core', detail: 'Reasoning & orchestration', icon: BrainCircuit, state: 'FOUNDATION' },
  { name: 'Notebook', detail: 'Memory & knowledge', icon: BookOpen, state: 'PLANNED' },
  { name: 'Research', detail: 'Discover & verify', icon: Compass, state: 'PLANNED' },
  { name: 'Creation Studio', detail: 'Make something new', icon: Sparkles, state: 'PLANNED' },
  { name: 'Automation', detail: 'Workflows & actions', icon: Workflow, state: 'PLANNED' },
  { name: 'Spatial Studio', detail: 'Interactive 3D space', icon: Boxes, state: 'PLANNED' },
  { name: 'Earth Intelligence', detail: 'Our world, explored', icon: Globe2, state: 'PLANNED' },
  { name: 'Control Centre', detail: 'System overview', icon: Settings2, state: 'FOUNDATION' },
]

const quickActions = [
  { label: 'Research a topic', icon: Search },
  { label: 'Open Notebook', icon: BookOpen },
  { label: 'Create something', icon: Plus },
]

export default function App() {
  const [activeModule, setActiveModule] = useState('Intelligence Core')
  const [command, setCommand] = useState('')
  const [notice, setNotice] = useState('')

  function submitCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!command.trim()) return
    setNotice('Command received by the interface. The Intelligence Core is not connected yet.')
    setCommand('')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="WAYNOVA OS home">
          <span className="brand-mark"><span className="brand-mark-core" /></span>
          <span className="brand-copy"><strong>WAYNOVA</strong><small>INTELLIGENT SYSTEMS</small></span>
        </a>
        <div className="side-label">YOUR ENVIRONMENT</div>
        <nav className="module-nav" aria-label="Main navigation">
          {modules.map(({ name, detail, icon: Icon }) => (
            <button className={activeModule === name ? 'nav-item active' : 'nav-item'} key={name} onClick={() => setActiveModule(name)}>
              <Icon size={17} strokeWidth={1.7} />
              <span><b>{name}</b><small>{detail}</small></span>
              {activeModule === name && <i />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="system-status"><span className="status-dot" /><span>INTERFACE</span><b>ONLINE</b></div>
          <button className="profile-button"><span className="avatar">W</span><span><b>Primary Operator</b><small>Personal workspace</small></span><Settings2 size={16} /></button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>WAYNOVA OS</span><ChevronRight size={14} /><b>{activeModule}</b></div>
          <div className="top-actions"><span className="secure-label"><ShieldCheck size={14} /> OPERATOR SPACE</span><span className="top-divider" /><button className="icon-button" aria-label="Activity"><Activity size={17} /></button><button className="icon-button" aria-label="System settings"><Settings2 size={17} /></button></div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-line" /> PERSONAL INTELLIGENCE ENVIRONMENT</div><h1>Good evening<span className="gold-dot">.</span></h1><p>A new layer of intelligence, taking shape.</p></div>
            <div className="version-chip"><span className="version-pulse" /> PREVIEW <b>0.1.0</b></div>
          </section>

          <section className="command-stage">
            <div className="stage-grid" />
            <div className="stage-topline"><span><i /> CENTRAL INTELLIGENCE</span><span>WN / CORE-01</span></div>
            <div className="stage-copy">
              <div className="core-status"><span className="pulse-dot" /> SYSTEM CONCEPT <span className="status-divider">/</span> INITIAL FOUNDATION</div>
              <h2>More than a<br /><em>command centre.</em></h2>
              <p>One environment for thinking, learning, creating and getting things done.</p>
              <button className="explore-button" onClick={() => setActiveModule('Intelligence Core')}>Enter intelligence core <ArrowUpRight size={16} /></button>
            </div>
            <div className="orbital-wrap"><div className="orbital-aura" /><OrbitalScene /><div className="orbit-label orbit-label-one"><span /> COGNITION <b>01</b></div><div className="orbit-label orbit-label-two"><span /> MEMORY <b>02</b></div><div className="orbit-caption"><span>WN</span><b>NEURAL FIELD</b><small>REAL-TIME 3D RENDER</small></div></div>
            <div className="stage-bottomline"><span>DESIGNED TO THINK IN SYSTEMS</span><span>01 <i /> 08 MODULES</span></div>
          </section>

          <section className="command-section">
            <div className="section-heading"><div><span className="section-kicker">INTERACTION LAYER</span><h3>What are we working on?</h3></div><span className="text-muted">NATURAL LANGUAGE INPUT</span></div>
            <form className="command-box" onSubmit={submitCommand}>
              <span className="command-orb"><Command size={17} /></span>
              <input value={command} onChange={(event) => setCommand(event.target.value)} placeholder="Give WAYNOVA a task, question or idea..." aria-label="Enter a command" />
              <button className="voice-button" type="button" aria-label="Voice input is not connected yet"><Mic size={17} /></button>
              <button className="send-button" type="submit" aria-label="Submit command"><Send size={16} /></button>
            </form>
            {notice && <p className="notice"><Activity size={14} /> {notice}</p>}
            <div className="quick-actions">{quickActions.map(({ label, icon: Icon }) => <button key={label} onClick={() => setNotice(label + ' is part of the planned workspace; its engine is not connected yet.')}><Icon size={15} />{label}<ArrowUpRight size={13} /></button>)}</div>
          </section>

          <section className="modules-section">
            <div className="section-heading"><div><span className="section-kicker">SYSTEM ARCHITECTURE</span><h3>Explore your environment</h3></div><span className="text-muted">MODULAR BY DESIGN</span></div>
            <div className="module-grid">
              {modules.slice(0, 6).map(({ name, detail, icon: Icon, state }, index) => (
                <button className={activeModule === name ? 'module-card selected' : 'module-card'} key={name} onClick={() => setActiveModule(name)}>
                  <span className="module-card-top"><span className="module-icon"><Icon size={18} /></span><span className="module-number">0{index + 1}</span></span>
                  <b>{name}</b><small>{detail}</small><span className={state === 'FOUNDATION' ? 'module-state foundation' : 'module-state'}>{state}</span><span className="module-arrow"><ArrowUpRight size={15} /></span>
                </button>
              ))}
            </div>
          </section>

          <section className="system-strip" aria-label="System foundations">
            <div><span className="strip-icon"><Cpu size={15} /></span><span><small>INTERFACE</small><b>React · TypeScript</b></span></div>
            <div><span className="strip-icon"><Layers3 size={15} /></span><span><small>GRAPHICS</small><b>Three.js · WebGL</b></span></div>
            <div><span className="strip-icon"><Database size={15} /></span><span><small>LONG-TERM MEMORY</small><b>Not connected</b></span></div>
            <div><span className="strip-icon"><CalendarDays size={15} /></span><span><small>BUILD STATUS</small><b>Visual foundation</b></span></div>
          </section>
          <footer className="footer"><span>WAYNOVA OS <b>•</b> BUILDING THE NEXT LAYER</span><span>AN INDEPENDENT INTELLIGENCE ENVIRONMENT</span></footer>
        </div>
      </main>
      <nav className="mobile-nav" aria-label="Mobile navigation">{modules.slice(0, 5).map(({ name, icon: Icon }) => <button key={name} className={activeModule === name ? 'mobile-active' : ''} onClick={() => setActiveModule(name)}><Icon size={19} /><span>{name.split(' ')[0]}</span></button>)}</nav>
    </div>
  )
}
