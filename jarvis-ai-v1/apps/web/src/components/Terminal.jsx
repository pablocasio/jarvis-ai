export default function Terminal({ logs }) {
  return (
    <section className="terminal">
      <div className="terminal-header">
        <span></span><span></span><span></span>
        <strong>JARVIS CONSOLE</strong>
      </div>

      <div className="terminal-body">
        {logs.map((log, index) => (
          <div key={index} className={`log log-${log.role}`}>
            <span>{log.time}</span>
            <pre>{log.content}</pre>
          </div>
        ))}
      </div>
    </section>
  )
}
