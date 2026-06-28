export function useVoice({ onText, onError }) {
  function speak(text) {
    if (!('speechSynthesis' in window)) return
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'es-PE'
    utterance.rate = 1
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  function listen() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      onError?.('Tu navegador no soporta reconocimiento de voz. Prueba con Chrome.')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'es-PE'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript
      onText?.(text)
    }

    recognition.onerror = () => {
      onError?.('No pude escuchar correctamente.')
    }

    recognition.start()
  }

  return { speak, listen }
}
