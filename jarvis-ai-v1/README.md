# JARVIS AI v1.0

Centro de Operaciones Inteligente para tu servidor Ubuntu.

## Qué trae esta v1.0

- Dashboard web tipo Jarvis.
- Backend FastAPI.
- Estado de CPU, RAM, disco, red y uptime.
- Comandos seguros: estado, Docker, memoria, disco, procesos, IP, limpiar pantalla.
- Botón de voz desde navegador.
- Respuesta hablada usando SpeechSynthesis del navegador.
- Panel responsive para laptop, tablet y celular.
- Docker Compose listo.

## Ejecutar local en VS Code

### 1. Backend

```bash
cd backend
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Linux/Mac:

```bash
source venv/bin/activate
```

Luego:

```bash
pip install -r requirements.txt
uvicorn api.main:app --host 0.0.0.0 --port 8000 --reload
```

Backend:
```txt
http://localhost:8000
```

### 2. Frontend

En otra terminal:

```bash
cd apps/web
npm install
npm run dev
```

Frontend:
```txt
http://localhost:5173
```

## Ejecutar en servidor con Docker

```bash
docker compose up -d --build
```

Abrir:

```txt
http://IP-DE-TU-SERVIDOR:5173
```

## Comandos de prueba

- estado del servidor
- ver docker
- memoria
- disco
- procesos
- ip del servidor
- limpiar pantalla

## Seguridad

Esta v1.0 NO ejecuta comandos libres escritos por el usuario.
Solo ejecuta acciones permitidas en `backend/actions/dispatcher.py`.
