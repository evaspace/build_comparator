import psutil
import platform
from src.Core.logger import app_logger

def get_os_info():
    try:
        return {
            "System": platform.system() or "Unknown",
            "Release": platform.release() or "Unknown",
            "Version": platform.version() or "Unknown",
            "Architecture": platform.machine() or "Unknown"
        }
    except Exception as e:
        app_logger.error(f"SystemCollector - OS Info Error: {e}")
        return {
            "System": None,
            "Release": None,
            "Version": None,
            "Architecture": None
        }

def get_disk_info():
    disks = []
    try:
        partitions = psutil.disk_partitions(all=False)
        for p in partitions:
            try:
                usage = psutil.disk_usage(p.mountpoint)
                disks.append({
                    "Device": p.device,
                    "Mountpoint": p.mountpoint,
                    "Fstype": p.fstype,
                    "Total_GB": round(usage.total / (1024 ** 3), 2),
                    "Free_GB": round(usage.free / (1024 ** 3), 2),
                    "Percent_Used": usage.percent
                })
            except PermissionError:
                app_logger.warning(f"SystemCollector - Disk Permission Error: {p.mountpoint}")
                continue
            except Exception as inner_e:
                app_logger.error(f"SystemCollector - Disk {p.mountpoint} Error: {inner_e}")
                continue
        return disks
    except Exception as e:
        app_logger.error(f"SystemCollector - Disk Info Global Error: {e}")
        return []
