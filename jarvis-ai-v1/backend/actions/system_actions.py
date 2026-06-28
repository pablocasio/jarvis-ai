import subprocess
from services.metrics import get_metrics, get_system_info

def run_safe(command: str):
    return subprocess.getoutput(command)

def action_status():
    return {
        "type": "status",
        "title": "Estado del servidor",
        "spoken": "Estado del servidor obtenido.",
        "data": get_metrics()
    }

def action_system():
    return {
        "type": "json",
        "title": "Información del sistema",
        "spoken": "Información del sistema obtenida.",
        "data": get_system_info()
    }

def action_docker():
    output = run_safe("docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'")
    if not output.strip():
        output = "No se encontraron contenedores activos o Docker no está disponible."
    return {
        "type": "terminal",
        "title": "Contenedores Docker",
        "spoken": "Contenedores Docker listados.",
        "output": output
    }

def action_memory():
    return {
        "type": "terminal",
        "title": "Memoria RAM",
        "spoken": "Memoria revisada.",
        "output": run_safe("free -h")
    }

def action_disk():
    return {
        "type": "terminal",
        "title": "Disco",
        "spoken": "Disco revisado.",
        "output": run_safe("df -h")
    }

def action_processes():
    return {
        "type": "terminal",
        "title": "Procesos principales",
        "spoken": "Procesos principales obtenidos.",
        "output": run_safe("ps aux --sort=-%mem | head -n 12")
    }

def action_ip():
    return {
        "type": "terminal",
        "title": "Direcciones IP",
        "spoken": "Direcciones IP obtenidas.",
        "output": run_safe("hostname -I && ip -br addr")
    }

def action_help():
    return {
        "type": "help",
        "title": "Comandos disponibles",
        "spoken": "Estos son los comandos disponibles.",
        "items": [
            "estado del servidor",
            "ver docker",
            "memoria",
            "disco",
            "procesos",
            "ip del servidor",
            "información del sistema",
            "limpiar pantalla"
        ]
    }
