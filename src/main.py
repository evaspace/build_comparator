import sys
from src.Core.logger import app_logger
from src.Collectors.hardware import get_cpu_info, get_ram_info
from src.Collectors.system import get_os_info, get_disk_info
from src.Collectors.software import get_installed_software
from src.Exporters.json_generator import export_to_json

def execute_scan():
    app_logger.info("Starting Infrastructure Scan...")
    
    audit_data = {
        "hardware": {
            "cpu": get_cpu_info(),
            "ram": get_ram_info()
        },
        "system": {
            "os": get_os_info(),
            "disks": get_disk_info()
        },
        "software": get_installed_software()
    }
    
    output_filename = "pc_blueprint.json"
    export_status = export_to_json(audit_data, output_filename)
    
    if export_status:
        app_logger.info(f"Scan complete. Data exported to {output_filename}")
        sys.exit(0)
    else:
        app_logger.error("Scan failed during JSON export.")
        sys.exit(1)

if __name__ == "__main__":
    execute_scan()
