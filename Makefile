.PHONY: scan build run stop clean all

IMAGE_NAME = pc-infra-scanner-ui
CONTAINER_NAME = pc-infra-ui-server
PORT = 8080

all: scan build run

scan:
	@echo "Lancement de l'extraction matérielle sur l'hôte..."
	PYTHONPATH=. python3 src/main.py
	@echo "Empreinte générée."

build:
	@echo "Construction de l'image Docker (Caddy + SPA)..."
	docker build -t $(IMAGE_NAME) .

run:
	@echo "Démarrage du serveur Web..."
	docker run -d --name $(CONTAINER_NAME) -p $(PORT):80 $(IMAGE_NAME)
	@echo "Interface accessible sur : http://localhost:$(PORT)"

stop:
	@echo "Arrêt et suppression du conteneur..."
	docker stop $(CONTAINER_NAME) || true
	docker rm $(CONTAINER_NAME) || true

clean: stop
	@echo "Nettoyage des fichiers générés..."
	rm -f pc_blueprint.json
	rm -f scanner_errors.log
