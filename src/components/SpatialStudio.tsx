import { useMemo, useRef, useState, type FormEvent, type PointerEvent } from 'react'
import {
  ArrowLeft, AudioLines, Bookmark, Building2,
  CircleHelp, Compass, Eye, Focus, Globe2, History, Layers3,
  Mic, Minus, Plus, RotateCcw, RotateCw, Send, Sparkles, SquareStack,
  Undo2, Redo2, WandSparkles, X
} from 'lucide-react'

type LayerKey = 'terrain' | 'buildings' | 'roads' | 'labels'

const initialHistory = [
  { title: 'World created', detail: 'Initial workspace', time: 'Just now' },
]

export default function SpatialStudio({ onClose }: { onClose: () => void }) {
  const [worldType, setWorldType] = useState<'real' | 'fictional'>('fictional')
  const [view, setView] = useState<'aerial' | 'walk'>('aerial')
  const [voiceMode, setVoiceMode] = useState(false)
  const [command, setCommand] = useState('')
  const [worldName, setWorldName] = useState('Untitled world')
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    terrain: true, buildings: true, roads: true, labels: true,
  })
  const [history, setHistory] = useState(initialHistory)
  const [historyIndex, setHistoryIndex] = useState(0)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [layersOpen, setLayersOpen] = useState(false)
  const [notice, setNotice] = useState('Your creative space is ready. Describe a world to begin.')
  const [saved, setSaved] = useState(false)
  const dragStart = useRef<{ x: number; rotation: number } | null>(null)

  const buildings = useMemo(() => Array.from({ length: 15 }, (_, i) => ({
    x: 7 + (i % 5) * 19 + (Math.floor(i / 5) % 2) * 5,
    y: 12 + Math.floor(i / 5) * 29,
    h: 18 + ((i * 17) % 35),
    w: 17 + ((i * 7) % 10),
  })), [])

  function addHistory(title: string) {
    const next = [{ title, detail: 'Workspace change', time: 'Just now' }, ...history.slice(0, 7)]
    setHistory(next)
    setHistoryIndex(0)
  }

  function submitCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const prompt = command.trim()
    if (!prompt) return
    setNotice(`Instruction added to the preview queue: “${prompt}”. AI generation will activate when the model connection is added.`)
    addHistory(`Prompt: ${prompt.length > 38 ? prompt.slice(0, 38) + '…' : prompt}`)
    if (worldName === 'Untitled world') setWorldName(worldType === 'fictional' ? 'New imagined world' : 'New map')
    setCommand('')
    setVoiceMode(false)
  }

  function startRotate(event: PointerEvent<HTMLDivElement>) {
    dragStart.current = { x: event.clientX, rotation }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function rotatePreview(event: PointerEvent<HTMLDivElement>) {
    if (!dragStart.current) return
    setRotation((dragStart.current.rotation + (event.clientX - dragStart.current.x) * 0.45 + 360) % 360)
  }

  function stopRotate() { dragStart.current = null }

  function changeView(next: 'aerial' | 'walk') {
    setView(next)
    addHistory(next === 'walk' ? 'Entered first-person view' : 'Returned to aerial view')
  }

  return (
    <main className="waynova world-studio">
      <header className="world-topbar">
        <button className="world-back" onClick={onClose}><ArrowLeft size={17}/><span>WAYNOVA</span></button>
        <div className="world-title"><span className="world-title-mark"><Globe2 size={16}/></span><div><b>WORLD STUDIO</b><small>SPATIAL INTELLIGENCE</small></div></div>
        <div className="world-top-actions">
          <button className={saved ? 'world-icon-btn is-saved' : 'world-icon-btn'} onClick={() => { setSaved(true); setNotice('World saved in this workspace prototype.') }} aria-label="Save world"><Bookmark size={16}/></button>
          <button className="world-icon-btn" onClick={() => setHistoryOpen(!historyOpen)} aria-label="Creation history"><History size={16}/></button>
          <button className="world-icon-btn" onClick={onClose} aria-label="Close workspace"><X size={17}/></button>
        </div>
      </header>

      <section className="world-toolbar">
        <div className="world-mode-switch">
          <button className={worldType === 'real' ? 'selected' : ''} onClick={() => { setWorldType('real'); setWorldName('New map'); addHistory('Switched to real-world map mode') }}><Globe2 size={14}/> REAL MAP</button>
          <button className={worldType === 'fictional' ? 'selected' : ''} onClick={() => { setWorldType('fictional'); setWorldName('New imagined world'); addHistory('Switched to fictional world mode') }}><Sparkles size={14}/> IMAGINARY WORLD</button>
        </div>
        <div className="world-tool-actions">
          <button onClick={() => setLayersOpen(!layersOpen)} className={layersOpen ? 'active' : ''}><Layers3 size={15}/> LAYERS</button>
          <button onClick={() => setHistoryOpen(!historyOpen)}><History size={15}/> HISTORY</button>
        </div>
      </section>

      <section className="world-canvas-wrap">
        <div className="world-circuit world-circuit-left"><i/><i/><i/></div>
        <div className="world-circuit world-circuit-right"><i/><i/><i/></div>
        <div className="world-canvas-head"><span><i/> PREVIEW ENVIRONMENT</span><span className="world-live-tag">LOCAL PREVIEW</span></div>
        <div className={view === 'walk' ? 'world-scene walk-view' : 'world-scene'}>
          <div className="scene-stars"/>
          <div className="scene-sun"/>
          <div className="scene-mountains"><i/><i/><i/></div>
          <div className="scene-ground" onPointerDown={startRotate} onPointerMove={rotatePreview} onPointerUp={stopRotate} onPointerCancel={stopRotate} style={{ transform: view === "walk" ? `perspective(400px) rotateX(12deg) scale(${zoom * 1.65}) translateY(12%) rotate(${rotation}deg)` : `perspective(560px) rotateX(57deg) scale(${zoom}) rotate(${rotation}deg)` }}>
            {layers.terrain && <div className="scene-contours"/>}
            {layers.roads && <div className="scene-road scene-road-one"/>}
            {layers.roads && <div className="scene-road scene-road-two"/>}
            {layers.buildings && buildings.map((building, i) => (
              <div className="scene-building" key={i} style={{ left: `${building.x}%`, top: `${building.y}%`, height: building.h, width: building.w }}>
                <i/><b/><em/>
              </div>
            ))}
            {layers.labels && <><span className="scene-label label-one">{worldType === 'real' ? 'CENTRAL DISTRICT' : 'AURELIA CITY'}</span><span className="scene-label label-two">SECTOR 07</span></>}
            <div className="scene-grid-lines"/>
          </div>
          {view === 'walk' && <div className="walk-overlay"><span>FIRST-PERSON EXPLORATION</span><div className="walk-reticle">+</div><small>WALK VIEW PREVIEW</small></div>}
          <div className="scene-coordinates">{worldType === 'real' ? 'MAP DATA · NOT CONNECTED' : 'PROCEDURAL WORLD PREVIEW'}</div>
        </div>

        <div className="world-canvas-controls">
          <div className="world-view-switch">
            <button className={view === 'aerial' ? 'selected' : ''} onClick={() => changeView('aerial')}><Compass size={14}/> AERIAL</button>
            <button className={view === 'walk' ? 'selected' : ''} onClick={() => changeView('walk')}><Eye size={14}/> WALK</button>
          </div>
          <div className="world-zoom-controls">
            <button onClick={() => setZoom(Math.max(.72, zoom - .12))} aria-label="Zoom out"><Minus size={15}/></button>
            <span>{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom(Math.min(1.6, zoom + .12))} aria-label="Zoom in"><Plus size={15}/></button>
            <button onClick={() => { setZoom(1); setRotation(0) }} aria-label="Reset view"><Focus size={14}/></button>
            <button onClick={() => setRotation((rotation + 15) % 360)} aria-label="Rotate preview"><RotateCw size={14}/></button>
          </div>
        </div>

        {layersOpen && <div className="world-popover layers-popover">
          <div className="popover-title">MAP LAYERS <button onClick={() => setLayersOpen(false)}><X size={13}/></button></div>
          {(['terrain', 'buildings', 'roads', 'labels'] as LayerKey[]).map(layer => (
            <label key={layer}><span>{layer[0].toUpperCase() + layer.slice(1)}</span><input type="checkbox" checked={layers[layer]} onChange={() => setLayers({ ...layers, [layer]: !layers[layer] })}/></label>
          ))}
        </div>}

        {historyOpen && <div className="world-popover history-popover">
          <div className="popover-title">CREATION HISTORY <button onClick={() => setHistoryOpen(false)}><X size={13}/></button></div>
          <div className="history-actions"><button onClick={() => { setHistoryIndex(Math.min(historyIndex + 1, history.length - 1)); setNotice('Moved to the previous saved workspace state (history prototype).') }}><Undo2 size={14}/> UNDO</button><button onClick={() => { setHistoryIndex(Math.max(0, historyIndex - 1)); setNotice('Moved forward in workspace history (history prototype).') }}><Redo2 size={14}/> REDO</button></div>
          {history.map((item, index) => <button className={index === historyIndex ? 'history-entry current' : 'history-entry'} key={index} onClick={() => { setHistoryIndex(index); setNotice(`Selected history entry: ${item.title}`) }}><span className="history-dot"/><span><b>{item.title}</b><small>{item.detail} · {item.time}</small></span></button>)}
        </div>}
      </section>

      <section className="world-bottom">
        <div className="world-bottom-heading"><div><span className="world-eyebrow">CURRENT PROJECT</span><h1>{worldName}</h1></div><span className="world-engine-label"><AudioLines size={13}/> AI WORKSPACE · PREVIEW</span></div>
        <form className={voiceMode ? 'world-prompt voice-active' : 'world-prompt'} onSubmit={submitCommand}>
          <button type="button" className="world-prompt-spark" aria-label="AI tools"><WandSparkles size={18}/></button>
          {voiceMode ? <div className="voice-placeholder"><span className="voice-bars"><i/><i/><i/><i/><i/></span><span>VOICE MODE · SPEECH INPUT CONNECTION PENDING</span></div> : <input value={command} onChange={e => setCommand(e.target.value)} placeholder="Describe a world, place or change you want to make…" aria-label="Describe a world"/>}
          <button type="button" className="world-mic" onClick={() => setVoiceMode(!voiceMode)} aria-label={voiceMode ? 'Switch to text input' : 'Switch to voice mode'}>{voiceMode ? <AudioLines size={17}/> : <Mic size={17}/>}</button>
          <button type="submit" className="world-send" aria-label="Send instruction"><Send size={16}/></button>
        </form>
        <p className="world-notice"><Sparkles size={13}/>{notice}</p>
        <div className="world-footer"><span><Building2 size={12}/> BUILD WORLDS</span><span><SquareStack size={12}/> MULTIPLE SCENES</span><span><RotateCcw size={12}/> VERSION HISTORY</span><span><CircleHelp size={12}/> SERVICES NOT CONNECTED</span></div>
      </section>
    </main>
  )
}
