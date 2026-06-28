import psutil
import platform
import socket
import time

def seconds_to_human(seconds: float):
    seconds = int(seconds)
    days = seconds // 86400
    hours = (seconds % 86400) // 3600
    minutes = (seconds % 3600) // 60
    return f"{days}d {hours}h {minutes}m"

def get_metrics():
    net = psutil.net_io_counters()
    boot = psutil.boot_time()
    return {
        "cpu": psutil.cpu_percent(interval=0.2),
        "ram": psutil.virtual_memory().percent,
        "disk": psutil.disk_usage("/").percent,
        "network_sent_mb": round(net.bytes_sent / 1024 / 1024, 2),
        "network_recv_mb": round(net.bytes_recv / 1024 / 1024, 2),
        "uptime": seconds_to_human(time.time() - boot),
    }

def get_system_info():
    return {
        "hostname": socket.gethostname(),
        "os": platform.system(),
        "platform": platform.platform(),
        "python": platform.python_version(),
        "machine": platform.machine(),
        "processor": platform.processor(),
    }
