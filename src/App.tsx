import { useState, type FormEvent } from 'react'
import { Activity, BookOpen, Boxes, BrainCircuit, Compass, Cpu, Globe2, Layers3, Mic, Search, Send, Settings2, ShieldCheck, Sparkles, Workflow, ArrowLeft, X } from 'lucide-react'
import { generateWaynovaResponse } from './lib/waynovaAI'
import OrbitalScene from './components/OrbitalScene'
import SpatialStudio from './components/SpatialStudio'

type CoreMessage = { id: number; role: 'operator' | 'core'; text: string }

function calculateSafely(expression: string): string {
  const compact = expression.replace(/\s+/g, '')
  const tokens = compact.match(/\d+(?:\.\d+)?|[()+\-*/]/g) ?? []
  if (!compact || tokens.join('') !== compact || compact.length > 80) return 'I could not read that calculation. Try something like: calculate (12 + 8) / 4.'
  let index = 0
  const factor = (): number => {
    const token = tokens[index++]
    if (token === '+') return factor()
    if (token === '-') return -factor()
    if (token === '(') {
      const value = expressionValue()
      if (tokens[index++] !== ')') throw new Error('Missing closing bracket')
      return value
    }
    if (token === undefined || !/^\d+(?:\.\d+)?$/.test(token)) throw new Error('Invalid number')
    return Number(token)
  }
  const term = (): number => {
    let value = factor()
    while (tokens[index] === '*' || tokens[index] === '/') {
      const operator = tokens[index++]
      const next = factor()
      if (operator === '/' && next === 0) throw new Error('Division by zero')
      value = operator === '*' ? value * next : value / next
    }
    return value
  }
  const expressionValue = (): number => {
    let value = term()
    while (tokens[index] === '+' || tokens[index] === '-') {
      const operator = tokens[index++]
      const next = term()
      value = operator === '+' ? value + next : value - next
    }
    return value
  }
  try {
    const result = expressionValue()
    if (index !== tokens.length || !Number.isFinite(result)) throw new Error('Invalid calculation')
    return '= ' + Number(result.toPrecision(12)).toString()
  } catch {
    return 'That calculation is incomplete or invalid. Check the brackets and operators, then try again.'
  }
}

function processCoreCommand(input: string): string | null {
  const command = input.trim()
  const normalized = command.toLowerCase()
  if (/^(help|commands|what can you do\??)$/.test(normalized)) {
    return 'CORE COMMANDS\n• help — show available commands\n• calculate 12 * (4 + 2) — solve arithmetic\n• time — show your device time\n• date — show today’s date\n• status — check the Core status\n• who are you — identify WAYNOVA\n• clear conversation — clear this session’s chat'
  }
  if (/^(status|system status)$/.test(normalized)) {
    return 'INTELLIGENCE CORE: ACTIVE\nMode: on-device AI + local command engine\nSession conversation: active\nModel: downloads on first AI request; long-term memory is not connected yet.'
  }
  if (/^(time|what time is it\??)$/.test(normalized)) {
    return 'Your device time is ' + new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', second: '2-digit' }).format(new Date()) + '.'
  }
  if (/^(date|today|what is the date\??)$/.test(normalized)) {
    return 'Today is ' + new Intl.DateTimeFormat(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date()) + '.'
  }
  if (normalized.startsWith('calculate ')) return calculateSafely(command.slice(10))
  if (/^[\d\s().+*/-]+$/.test(command) && /[+*/-]/.test(command)) return calculateSafely(command)
  if (/^(who are you|what is waynova\??)$/.test(normalized)) {
    return 'I am WAYNOVA OS — a modular digital intelligence environment. My local Core can process basic commands now; connecting a secure AI reasoning service is a later milestone.'
  }
  return null
}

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
  const [messages, setMessages] = useState<CoreMessage[]>([])
  const [aiBusy, setAiBusy] = useState(false)
  const [aiStatus, setAiStatus] = useState('ON-DEVICE AI · READY')

  async function submitCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const submitted = command.trim()
    if (!submitted || aiBusy) return
    if (submitted.toLowerCase() === 'clear conversation') {
      setMessages([])
      setCommand('')
      return
    }
    const userMessage: CoreMessage = { id: Date.now(), role: 'operator', text: submitted }
    setMessages((current) => [...current, userMessage].slice(-24))
    setCommand('')
    const localResponse = processCoreCommand(submitted)
    if (localResponse !== null) {
      setMessages((current) => [...current, { id: Date.now() + 1, role: 'core' as const, text: localResponse }].slice(-24))
      return
    }
    setAiBusy(true)
    setAiStatus('LOADING ON-DEVICE AI')
    try {
      const conversation = [
        ...messages.slice(-10).map((message) => ({ role: message.role === 'operator' ? 'user' as const : 'assistant' as const, content: message.text })),
        { role: 'user' as const, content: submitted },
      ]
      const answer = await generateWaynovaResponse(conversation, setAiStatus)
      setMessages((current) => [...current, { id: Date.now() + 2, role: 'core' as const, text: answer }].slice(-24))
      setAiStatus('ON-DEVICE AI · READY')
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'Unknown model error'
      setMessages((current) => [...current, { id: Date.now() + 3, role: 'core' as const, text: 'I could not start the local AI model. Check your internet connection and available device memory, then try again. Details: ' + detail }].slice(-24))
      setAiStatus('AI MODEL NEEDS ATTENTION')
    } finally {
      setAiBusy(false)
    }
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
            <div className="intelligence-connection"><span/> OPERATOR CONSOLE <b>{aiStatus}</b></div>
            <form className="intelligence-prompt" onSubmit={submitCommand}>
              <input value={command} onChange={(event) => setCommand(event.target.value)} placeholder="Give WAYNOVA a task, question or idea…" aria-label="Write a command to WAYNOVA"/>
              <button type="button" className="voice-button" aria-label="Voice input coming later"><Mic size={17}/></button>
              <button type="submit" className="send-button" aria-label="Send command"><Send size={16}/></button>
            </form>
            <div className="core-conversation" aria-live="polite">
              {messages.length === 0 ? <p className="core-empty-state">CORE READY <span>·</span> {aiBusy ? 'AI is working…' : 'Ask WAYNOVA anything.'}</p> : messages.map((message) => (
                <article key={message.id} className={`core-message core-message-${message.role}`}>
                  <span>{message.role === 'operator' ? 'YOU' : 'WAYNOVA CORE'}</span>
                  <p>{message.text}</p>
                </article>
              ))}
            </div>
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
            <button className="close-environment" onClick={() => { setDepartmentOpen(false) }} aria-label="Return to core"><X size={18}/></button>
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
            <div className="core-conversation" aria-live="polite">
              {messages.length === 0 ? <p className="core-empty-state">CORE READY <span>·</span> Type “help” to begin.</p> : messages.map((message) => (
                <article key={message.id} className={`core-message core-message-${message.role}`}>
                  <span>{message.role === 'operator' ? 'YOU' : 'WAYNOVA CORE'}</span>
                  <p>{message.text}</p>
                </article>
              ))}
            </div>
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
          <div className="core-conversation" aria-live="polite">
              {messages.length === 0 ? <p className="core-empty-state">CORE READY <span>·</span> Type “help” to begin.</p> : messages.map((message) => (
                <article key={message.id} className={`core-message core-message-${message.role}`}>
                  <span>{message.role === 'operator' ? 'YOU' : 'WAYNOVA CORE'}</span>
                  <p>{message.text}</p>
                </article>
              ))}
            </div>
        </section>
        <div className="launchpad-footer"><span>WAYNOVA DIGITAL</span><span>BUILT FOR CURIOSITY <b>✦</b></span></div>
      </div>
    </main>
  )
}
