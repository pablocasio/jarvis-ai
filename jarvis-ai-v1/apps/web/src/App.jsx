import { useEffect, useState } from 'react'
import { Cpu, HardDrive, MemoryStick, Network, Server, ShieldCheck } from 'lucide-react'
import MetricCard from './components/MetricCard'
import Terminal from './components/Terminal'
import CommandPanel from './components/CommandPanel'
import { getStatus, sendCommand } from './lib/api'
import { useVoice } from './hooks/useVoice'

function now() {
  return new Date().toLocaleTimeString()
}

function formatResponse(data) {
  if (data.type === 'status') {
    return JSON.stringify(data.data, null, 2)
  }

  if (data.type === 'terminal') {
    return data.output
  }

  if (data.type === 'json') {
    return JSON.stringify(data.data, null, 2)
  }

  if (data.type === 'help') {
    return data.items.map((item) => `• ${item}`).join('\n')
  }

  return data.message || data.suggestion || JSON.stringify(data, null, 2)
}

export default function App() {
  const [status, setStatus] = useState({})
  const [text, setText] = useState('')
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [logs, setLogs] = useState([
    { role: 'system', time: now(), content: 'JARVIS AI v1.0 iniciado. Escribe "ayuda" para ver comandos.' }
  ])

  const { speak, listen } = useVoice({
    onText: (spokenText) => {
      setText(spokenText)
      execute(spokenText)
    },
    onError: (err) => pushLog('system', err)
  })

  function pushLog(role, content) {
    setLogs(prev => [...prev.slice(-20), { role, time: now(), content }])
  }

  async function loadStatus() {
    try {
      const data = await getStatus()
      setStatus(data)
    } catch {
      pushLog('system', 'Backend desconectado. Revisa que FastAPI esté corriendo en el puerto 8000.')
    }
  }

  async function execute(commandText = text) {
    if (!commandText.trim()) return

    pushLog('user', `> ${commandText}`)

    try {
      const data = await sendCommand(commandText)

      if (data.type === 'clear') {
        setLogs([{ role: 'system', time: now(), content: 'Pantalla limpiada.' }])
        return
      }

      const response = formatResponse(data)
      pushLog('jarvis', response)

      if (voiceEnabled && data.spoken) {
        speak(data.spoken)
      }

      setText('')
      loadStatus()
    } catch {
      pushLog('system', 'Error conectando con el backend.')
    }
  }

  useEffect(() => {
    loadStatus()
    const timer = setInterval(loadStatus, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">Centro de Operaciones Inteligente</p>
          <h1>JARVIS AI</h1>
          <p className="subtitle">
            Controla tu servidor Ubuntu, Docker y servicios desde laptop, tablet o celular.
          </p>
        </div>

        <div className="core">
          <div className="ring ring-a"></div>
          <div className="ring ring-b"></div>
          <div className="pulse"></div>
        </div>
      </header>

      <section className="metrics">
        <MetricCard label="CPU" value={status.cpu} icon={<Cpu size={20} />} />
        <MetricCard label="RAM" value={status.ram} icon={<MemoryStick size={20} />} />
        <MetricCard label="DISCO" value={status.disk} icon={<HardDrive size={20} />} />
      </section>

      <section className="grid">
        <div>
          <CommandPanel
            text={text}
            setText={setText}
            onSend={() => execute()}
            onListen={listen}
            voiceEnabled={voiceEnabled}
            setVoiceEnabled={setVoiceEnabled}
          />

          <Terminal logs={logs} />
        </div>

        <aside className="side">
          <div className="status-card">
            <Server />
            <div>
              <span>Uptime</span>
              <strong>{status.uptime || '--'}</strong>
            </div>
          </div>

          <div className="status-card">
            <Network />
            <div>
              <span>Red recibida</span>
              <strong>{status.network_recv_mb ?? '--'} MB</strong>
            </div>
          </div>

          <div className="status-card">
            <Network />
            <div>
              <span>Red enviada</span>
              <strong>{status.network_sent_mb ?? '--'} MB</strong>
            </div>
          </div>

          <div className="status-card secure">
            <ShieldCheck />
            <div>
              <span>Modo seguro</span>
              <strong>Acciones permitidas</strong>
            </div>
          </div>

          <div className="quick">
            <button onClick={() => execute('estado del servidor')}>Estado</button>
            <button onClick={() => execute('ver docker')}>Docker</button>
            <button onClick={() => execute('procesos')}>Procesos</button>
            <button onClick={() => execute('ip del servidor')}>IP</button>
          </div>
        </aside>
      </section>
    </main>
  )
}
