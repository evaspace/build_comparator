@echo off

IF NOT EXIST "venv\" (
    python -m venv venv
)

call venv\Scripts\activate.bat
pip install -r requirements.txt

set PYTHONPATH=.
python src\main.py

move /Y pc_blueprint.json web\ >nul 2>&1

cd web
python -m http.server 8080
