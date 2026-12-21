import { useState, type FormEvent } from 'react'
import { Activity, BookOpen, Boxes, BrainCircuit, Compass, Cpu, Globe2, Layers3, Mic, Plus, Search, Send, Settings2, ShieldCheck, Sparkles, Workflow, X } from 'lucide-react'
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

export default function App() {
  const [entered, setEntered] = useState(false)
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
    <main className={entered ? 'waynova entered' : 'waynova'}>
      {!entered ? (
        <button className="core-entry" onClick={() => setEntered(true)} aria-label="Enter WAYNOVA OS">
          <span className="entry-aura" /><OrbitalScene />
        </button>
      ) : (
        <div className="environment">
          <header className="environment-top">
            <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setEntered(false) }}><span className="brand-mark" />WAYNOVA</a>
            <span className="environment-status"><i /> SYSTEM INTERFACE</span>
            <button className="close-environment" onClick={() => setEntered(false)} aria-label="Return to core"><X size={18}/></button>
          </header>
          <section className="radial-workspace">
            <div className="workspace-halo" />
            <div className="core-center"><OrbitalScene /><span className="core-caption">INTELLIGENCE CORE</span></div>
            <div className="orbit-panels">
              {modules.map(({ name, detail, icon: Icon }, index) => (
                <button key={name} className={activeModule === name ? 'orbit-panel active' : 'orbit-panel'} style={{ '--panel-index': index } as React.CSSProperties} onClick={() => setActiveModule(name)}>
                  <span className="panel-icon"><Icon size={19}/></span><span className="panel-copy"><b>{name}</b><small>{detail}</small></span><span className="panel-state">{activeModule === name ? 'ACTIVE' : 'OPEN'}</span>
                </button>
              ))}
            </div>
          </section>
          <section className="interaction-dock">
            <div className="dock-heading"><span>{activeModule}</span><small>READY FOR INPUT</small></div>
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
      )}
    </main>
  )
}
