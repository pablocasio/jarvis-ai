from actions.system_actions import (
    action_status,
    action_docker,
    action_memory,
    action_disk,
    action_processes,
    action_ip,
    action_system,
    action_help,
)

def dispatch_command(text: str):
    t = text.lower().strip()

    if not t:
        return {
            "type": "text",
            "title": "Sin comando",
            "spoken": "Escribe o dicta un comando.",
            "message": "Escribe o dicta un comando."
        }

    if "ayuda" in t or "comandos" in t:
        return action_help()

    if "estado" in t or "servidor" in t or "estatus" in t:
        return action_status()

    if "docker" in t or "contenedor" in t or "contenedores" in t:
        return action_docker()

    if "memoria" in t or "ram" in t:
        return action_memory()

    if "disco" in t or "almacenamiento" in t:
        return action_disk()

    if "procesos" in t or "consumo" in t:
        return action_processes()

    if "ip" in t or "dirección" in t or "red" in t:
        return action_ip()

    if "sistema" in t or "host" in t:
        return action_system()

    if "limpiar" in t or "borra pantalla" in t:
        return {
            "type": "clear",
            "title": "Pantalla limpiada",
            "spoken": "Pantalla limpiada.",
            "message": "clear"
        }

    return {
        "type": "text",
        "title": "Comando no reconocido",
        "spoken": "Todavía no tengo esa acción configurada.",
        "message": f"No reconozco todavía: {text}",
        "suggestion": "Prueba: estado del servidor, ver docker, memoria, disco, procesos, ip del servidor."
    }
