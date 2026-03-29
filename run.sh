#!/bin/bash
set -e

if [ ! -d "venv" ]; then
    python3 -m venv venv
fi

source venv/bin/activate
pip install -r requirements.txt

PYTHONPATH=. python3 src/main.py

mv pc_blueprint.json web/ || true

cd web
python3 -m http.server 8080
