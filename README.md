# 🚀 PC Infra-Scanner & Comparison Engine

![Python](https://img.shields.io/badge/Python-3.8%2B-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow)
![License](https://img.shields.io/badge/License-MIT-green)
![OS](https://img.shields.io/badge/OS-Windows%20%7C%20Linux-lightgrey)
![Author](https://img.shields.io/badge/Author-Morgan%20Pierrefeu-purple)

> **PC Infra-Scanner** is a cross-platform hardware and software audit tool, paired with an ultra-fast web comparison engine (SPA). It generates infrastructure fingerprints (JSON Blueprints) and allows you to visually compare performance and components across multiple machines — entirely **without external servers, databases, or Docker**.

---

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Prerequisites](#-prerequisites)
- [Installation & Quick Start](#-installation--quick-start)
- [How to Use the Comparison](#-how-to-use-the-comparison)
- [Project Structure](#-project-structure)
- [About the Author](#-about-the-author)
- [License](#-license)

---

## ✨ Features

### 🔍 Cross-Platform Extraction
Standardized and automatic collection of system data on **Windows** and **Linux** :
- **CPU** : physical and logical core count, frequency, model
- **RAM** : total, used, and available capacity
- **Physical Disks** : capacity, used space, mount point
- **Operating System** : version, architecture, uptime
- **Software Inventory** : list of installed applications

### 🔒 Privacy-First (Zero Data Leakage)
All processing and web hosting runs **locally on your machine**. No data is ever sent to third-party servers. Your information stays yours.

### ⚡ Zero-Config Deploy
- No database to configure
- No Docker required
- Single prerequisite: **Python 3.8+**
- Single launch file: `run.bat` (Windows) or `run.sh` (Linux)

### 🎨 Visual Diffing Engine (Tech-Noir UI)
The web interface automatically highlights:
- ✅ **Hardware advantages** of one machine over the other (e.g. more CPU cores, more RAM)
- ⚠️ **Nearly full disks** (visual alerts on storage saturation)
- 📊 A clean, instant side-by-side display with no page reload

---

## ⚙️ Architecture

The project enforces a strict separation of concerns (**Single Responsibility Principle**):
```
┌─────────────────────────────────────────────────┐
│                  BACKEND (Python)                │
│                                                  │
│  Extraction probes (psutil, registry, packages)  │
│              ▼                                   │
│       Generates pc_blueprint.json                │
└─────────────────────────────────────────────────┘
                        │
                    JSON File
                        │
                        ▼
┌─────────────────────────────────────────────────┐
│             FRONTEND (HTML/CSS/JS)               │
│                                                  │
│   Single Page Application — Drag & Drop JSON     │
│   Real-time comparison and DOM rendering         │
└─────────────────────────────────────────────────┘
```

**Backend (Python):** Extraction probes are encapsulated in independent classes (`Collectors/`). Each probe is responsible for a single data category (Hardware, System, Software). The result is serialized into a standardized `pc_blueprint.json` file.

**Frontend (Vanilla HTML/CSS/JS):** A framework-free Single Page Application. It ingests Blueprint files via **Drag & Drop** and renders the comparison interface in real time, directly in the browser.

---

## 🛠️ Prerequisites

- [**Python 3.8+**](https://www.python.org/downloads/) — installed and accessible in the system `PATH`.

> ℹ️ All other Python dependencies (`psutil`, etc.) are automatically installed in an isolated virtual environment on first launch. Nothing is installed globally on your system.

---

## 🚀 Installation & Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/evaspace/PC-Infra-Scanner.git
cd PC-Infra-Scanner
```

### 2. Run the automation script

The script handles everything automatically:
1. Creates an isolated Python virtual environment
2. Installs all dependencies
3. Runs the system scan → generates `pc_blueprint.json`
4. Starts a local web server and opens the interface

**On Windows:**
```bat
run.bat
```

**On Linux / macOS:**
```bash
chmod +x run.sh   # only required on first launch
./run.sh
```

### 3. Access the interface

The interface opens automatically in your browser at:
```
http://localhost:8080
```

---

## 📊 How to Use the Comparison

The comparison works via **Drag & Drop** — no additional configuration required.

| Step | Action |
|------|--------|
| **1** | Run the script on **Machine A**. Retrieve `pc_blueprint.json` and rename it (e.g. `machine_A.json`). |
| **2** | Run the script on **Machine B**. Retrieve its `pc_blueprint.json` and rename it (e.g. `machine_B.json`). |
| **3** | Launch the web interface (`run.bat` or `./run.sh`) on either machine. |
| **4** | Drag and drop `machine_A.json` into the **first panel**. |
| **5** | Drag and drop `machine_B.json` into the **second panel**. |
| **6** | The differential analysis renders **instantly**. |

> 💡 **Tip:** You can also compare snapshots taken at different dates on the same machine to track infrastructure changes over time.

---

## 📂 Project Structure
```
└── PC-Infra-Scanner/
    ├── Caddyfile                   # Reverse proxy configuration (Caddy)
    ├── Dockerfile                  # Container image definition
    ├── Makefile                    # Automation shortcuts (build, run, clean)
    ├── README.md                   # Project documentation
    ├── invoke_scanner.py           # Alternative entry point / CLI wrapper
    ├── pc_blueprint.json           # ← Generated scan output (git-ignored)
    ├── requirements.txt            # Python dependencies (for virtual env)
    ├── run.bat                     # Automated launcher — Windows
    ├── run.sh                      # Automated launcher — Linux / macOS
    ├── scanner_errors.log          # Runtime error log (git-ignored)
    ├── src/                        # Python source code (backend)
    │   ├── main.py                 # Main orchestrator — entry point
    │   ├── Collectors/             # Extraction probes (one per data category)
    │   │   ├── hardware.py         #   → CPU, RAM, physical disks
    │   │   ├── software.py         #   → Installed software inventory
    │   │   ├── system.py           #   → OS, architecture, uptime
    │   │   └── __pycache__/        #   (Python bytecode cache — git-ignored)
    │   ├── Core/                   # Cross-cutting infrastructure
    │   │   ├── config.py           #   → Global constants and settings
    │   │   ├── logger.py           #   → Centralized logging setup
    │   │   └── __pycache__/        #   (Python bytecode cache — git-ignored)
    │   ├── Exporters/              # Output serialization layer
    │   │   ├── json_generator.py   #   → Builds and validates the Blueprint JSON
    │   │   └── __pycache__/        #   (Python bytecode cache — git-ignored)
    │   └── Utils/
    │       └── converters.py       #   → Unit conversion helpers (bytes, Hz, etc.)
    └── web/                        # Frontend — Single Page Application
        ├── index.html              #   → SPA structure and layout
        ├── style.css               #   → Tech-Noir dark theme
        └── compare.js              #   → Comparison logic and DOM rendering engine
```

---

## 👤 About the Author

**Morgan Pierrefeu** — Engineering Student at EPITA Lyon & Entrepreneur

> *"If I have to do it three times, I automate it."*

This project is a concrete proof of that philosophy: a tool born from a real need, designed to save time immediately, with zero friction for the end user.

| | |
|---|---|
| 🎓 | **EPITA Lyon** — Preparatory Engineering Cycle (2025–2030) |
| 💼 | **Sole Trader** — Services & Automation (2024–Present) |
| 🌍 | **Lyon, France** |

**Core stack:** Python · Flask · Bash · SQL · SQLite · Linux · Git · Selenium

[![LinkedIn](https://img.shields.io/badge/LinkedIn-morgan--pierrefeu-blue?style=flat&logo=linkedin)](https://www.linkedin.com/in/morgan-pierrefeu)
[![Email](https://img.shields.io/badge/Email-morgan@pierref.eu-red?style=flat&logo=gmail)](mailto:morgan@pierref.eu)
[![GitHub](https://img.shields.io/badge/GitHub-evaspace-black?style=flat&logo=github)](https://github.com/evaspace)
[![Website](https://img.shields.io/badge/Website-pierref.eu-lightgrey?style=flat)](https://pierref.eu)

---

## 📄 License

This project is distributed under the **MIT License**.

You are free to:
- ✅ Use this project for personal or commercial purposes
- ✅ Modify and adapt the code
- ✅ Redistribute your modified versions

See the [`LICENSE`](./LICENSE) file for the full text.

---

<p align="center">
  Built with ☕ by <a href="https://pierref.eu">Morgan Pierrefeu</a> — Contributions welcome via <a href="https://github.com/evaspace/PC-Infra-Scanner/issues">Issues</a> and <a href="https://github.com/evaspace/PC-Infra-Scanner/pulls">Pull Requests</a>
</p>
