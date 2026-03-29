import platform
import subprocess
from src.Core.logger import app_logger

def get_installed_software():
    current_os = platform.system()
    software_list = []

    if current_os == "Windows":
        try:
            import winreg
            paths = [
                (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall"),
                (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall"),
                (winreg.HKEY_CURRENT_USER, r"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall")
            ]
            
            for hkey, path in paths:
                try:
                    key = winreg.OpenKey(hkey, path)
                    for i in range(0, winreg.QueryInfoKey(key)[0]):
                        try:
                            subkey_name = winreg.EnumKey(key, i)
                            subkey = winreg.OpenKey(key, subkey_name)
                            try:
                                name, _ = winreg.QueryValueEx(subkey, "DisplayName")
                                if name and name not in [s['Name'] for s in software_list]:
                                    try:
                                        version, _ = winreg.QueryValueEx(subkey, "DisplayVersion")
                                    except OSError:
                                        version = "Unknown"
                                    software_list.append({"Name": name, "Version": version})
                            except OSError:
                                pass
                            finally:
                                winreg.CloseKey(subkey)
                        except OSError:
                            continue
                    winreg.CloseKey(key)
                except OSError:
                    continue
        except ImportError as e:
            app_logger.error(f"SoftwareCollector - winreg import failed: {e}")
        except Exception as e:
            app_logger.error(f"SoftwareCollector - Windows Error: {e}")

    elif current_os == "Linux":
        try:
            result = subprocess.run(
                ['dpkg-query', '-W', '-f=${binary:Package}||${Version}\n'],
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True
            )
            if result.returncode == 0:
                for line in result.stdout.strip().split('\n'):
                    parts = line.split('||')
                    if len(parts) == 2:
                        software_list.append({"Name": parts[0], "Version": parts[1]})
        except FileNotFoundError:
            app_logger.warning("SoftwareCollector - dpkg not found. Unsupported Linux package manager.")
        except Exception as e:
            app_logger.error(f"SoftwareCollector - Linux Error: {e}")

    return software_list
