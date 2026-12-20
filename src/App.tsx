import { useState, type FormEvent } from 'react'
import {
  Activity, ArrowUpRight, AudioLines, BookOpen, Boxes, BrainCircuit, CalendarDays,
  ChevronRight, Command, Compass, Cpu, Database, Globe2, Layers3, MessageSquare,
  Mic, Plus, Search, Send, Settings2, ShieldCheck, Sparkles, Workflow,
} from 'lucide-react'
import OrbitalScene from './components/OrbitalScene'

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

const quickActions = [
  { label: 'Start research', icon: Search },
  { label: 'Open notebook', icon: BookOpen },
  { label: 'Create something', icon: Plus },
]

export default function App() {
  const [activeModule, setActiveModule] = useState('Intelligence Core')
  const [command, setCommand] = useState('')
  const [notice, setNotice] = useState('')

  function submitCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!command.trim()) return
    setNotice('Command captured. Connect the Intelligence Core to enable execution.')
    setCommand('')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="WAYNOVA OS home">
          <span className="brand-mark"><span /></span>
          <span><strong>WAYNOVA</strong><small>OPERATING SYSTEM</small></span>
        </a>
        <div className="side-label">WORKSPACE</div>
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
          <div className="system-status"><span className="status-dot" /><span>LOCAL INTERFACE</span><b>READY</b></div>
          <button className="profile-button"><span className="avatar">W</span><span><b>Primary Operator</b><small>Personal workspace</small></span><Settings2 size={16} /></button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>WAYNOVA</span><ChevronRight size={14} /><b>{activeModule}</b></div>
          <div className="top-actions"><span className="secure-label"><ShieldCheck size={14} /> PRIVATE WORKSPACE</span><button className="icon-button" aria-label="Activity"><Activity size={18} /></button><button className="icon-button" aria-label="System settings"><Settings2 size={18} /></button></div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-line" /> PERSONAL INTELLIGENCE ENVIRONMENT</div><h1>Good evening<span className="gold-dot">.</span></h1><p>Your workspace is ready. What shall we work on?</p></div>
            <div className="date-chip"><CalendarDays size={15} /> <span>WAYNOVA OS <b>0.1</b></span></div>
          </section>

          <section className="hero-panel">
            <div className="hero-copy">
              <div className="core-status"><span className="pulse-dot" /> CORE INTERFACE <span className="status-divider">/</span> INITIALIZED</div>
              <h2>Think beyond<br /><em>the ordinary.</em></h2>
              <p>A unified space for ideas, knowledge, creation and action.</p>
              <button className="explore-button" onClick={() => setActiveModule('Intelligence Core')}>Explore intelligence core <ArrowUpRight size={16} /></button>
            </div>
            <div className="orbital-wrap"><div className="orbital-glow" /><OrbitalScene /><div className="orbit-caption"><span>WN</span><b>NEURAL INTERFACE</b><small>3D / WEBGL</small></div></div>
            <div className="hero-index">01 <span>/</span> 08</div>
          </section>

          <section className="command-section">
            <div className="section-heading"><div><span className="section-kicker">INTERACTION</span><h3>Command interface</h3></div><span className="text-muted">TEXT INPUT <span className="tiny-dot" /> VOICE READY UI</span></div>
            <form className="command-box" onSubmit={submitCommand}>
              <Command size={19} className="command-symbol" />
              <input value={command} onChange={(event) => setCommand(event.target.value)} placeholder="Tell WAYNOVA what you want to accomplish..." aria-label="Enter a command" />
              <button className="voice-button" type="button" aria-label="Voice input is not connected yet"><Mic size={18} /></button>
              <button className="send-button" type="submit" aria-label="Submit command"><Send size={17} /></button>
            </form>
            {notice && <p className="notice"><Activity size={14} /> {notice}</p>}
            <div className="quick-actions">{quickActions.map(({ label, icon: Icon }) => <button key={label} onClick={() => setNotice(label + ' is part of the planned workspace; its engine is not connected yet.')}><Icon size={15} />{label}<ArrowUpRight size={13} /></button>)}</div>
          </section>

          <section className="modules-section">
            <div className="section-heading"><div><span className="section-kicker">YOUR ENVIRONMENT</span><h3>Intelligence modules</h3></div><button className="view-all" onClick={() => setNotice('All eight initial module entry points are shown here.')}>VIEW ALL <ArrowUpRight size={14} /></button></div>
            <div className="module-grid">
              {modules.slice(0, 6).map(({ name, detail, icon: Icon }, index) => <button className={activeModule === name ? 'module-card selected' : 'module-card'} key={name} onClick={() => setActiveModule(name)}><span className="module-icon"><Icon size={19} /></span><span className="module-number">0{index + 1}</span><b>{name}</b><small>{detail}</small><span className="module-arrow"><ArrowUpRight size={15} /></span></button>)}
            </div>
          </section>

          <footer className="footer"><span>WAYNOVA OS <b>•</b> BUILDING THE NEXT LAYER</span><span><Cpu size={13} /> GRAPHICS ENGINE: THREE.JS / WEBGL</span><span><Database size={13} /> MEMORY: NOT CONNECTED</span><span><Layers3 size={13} /> FOUNDATION BUILD</span></footer>
        </div>
      </main>
      <nav className="mobile-nav" aria-label="Mobile navigation">{modules.slice(0, 5).map(({ name, icon: Icon }) => <button key={name} className={activeModule === name ? 'mobile-active' : ''} onClick={() => setActiveModule(name)}><Icon size={19} /><span>{name.split(' ')[0]}</span></button>)}</nav>
    </div>
  )
}
