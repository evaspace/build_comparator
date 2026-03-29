import psutil
import platform
from src.Core.logger import app_logger

def get_cpu_info():
    try:
        cpu_frequencies = psutil.cpu_freq()
        maximum_frequency = round(cpu_frequencies.max, 2) if cpu_frequencies else None
        
        return {
            "Name": platform.processor() or "Unknown",
            "NumberOfCores": psutil.cpu_count(logical=False) or 0,
            "NumberOfLogicalProcessors": psutil.cpu_count(logical=True) or 0,
            "MaxClockSpeed": maximum_frequency
        }
    except Exception as e:
        app_logger.error(f"HardwareCollector - CPU Info Error: {e}")
        return {
            "Name": None,
            "NumberOfCores": None,
            "NumberOfLogicalProcessors": None,
            "MaxClockSpeed": None
        }

def get_ram_info():
    try:
        virtual_memory = psutil.virtual_memory()
        
        return {
            "RAM_Total_GB": round(virtual_memory.total / (1024 ** 3), 2),
            "RAM_Available_GB": round(virtual_memory.available / (1024 ** 3), 2),
            "RAM_Percent_Used": virtual_memory.percent
        }
    except Exception as e:
        app_logger.error(f"HardwareCollector - RAM Info Error: {e}")
        return {
            "RAM_Total_GB": None,
            "RAM_Available_GB": None,
            "RAM_Percent_Used": None
        }
