FROM caddy:2-alpine

# Remplacement du Caddyfile par défaut
COPY Caddyfile /etc/caddy/Caddyfile

# Copie exclusive des fichiers de la Single Page Application
COPY web/ /srv/

# Exposition du port web
EXPOSE 80
