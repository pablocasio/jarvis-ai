import { Mic, Send, Volume2 } from 'lucide-react'

export default function CommandPanel({ text, setText, onSend, onListen, voiceEnabled, setVoiceEnabled }) {
  return (
    <section className="command-panel">
      <div className="input-shell">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSend()}
          placeholder="Ej: estado del servidor, ver docker, memoria, disco..."
        />

        <button onClick={onListen} title="Hablar">
          <Mic size={19} />
        </button>

        <button onClick={() => setVoiceEnabled(!voiceEnabled)} title="Voz de respuesta" className={voiceEnabled ? 'active' : ''}>
          <Volume2 size={19} />
        </button>

        <button onClick={onSend} title="Enviar">
          <Send size={19} />
        </button>
      </div>
    </section>
  )
}
