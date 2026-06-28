# Arquitectura JARVIS AI v1.0

```txt
Laptop / Tablet / Celular
        ↓
Frontend React
        ↓ HTTP
Backend FastAPI
        ↓
Dispatcher de acciones seguras
        ↓
Ubuntu Server / Docker / sistema
```

## Regla principal

El usuario no puede ejecutar comandos libres.

El backend solo responde a comandos definidos en:

```txt
backend/actions/dispatcher.py
```

## Módulos futuros

- Login JWT
- Ollama
- Whisper
- Piper TTS
- n8n
- Backups
- Logs en vivo
- Despliegue automático
