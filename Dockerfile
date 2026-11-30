# syntax=docker/dockerfile:1
# ---------------------------------------------------------
# ABC Automobile – site statique servi par nginx
#   docker build -t abc-automobile .
#   docker run -p 8080:8080 abc-automobile
#   -> http://localhost:8080
# Compatible Render (runtime: docker, $PORT injecté automatiquement).
# ---------------------------------------------------------
FROM nginx:1.27-alpine

# Retirer la config par défaut ; ajouter la nôtre en template.
RUN rm -f /etc/nginx/conf.d/default.conf
COPY docker/nginx.default.conf.template /etc/nginx/templates/default.conf.template

# Ne substituer QUE $PORT dans le template (protège $uri, $request_uri, ...)
ENV NGINX_ENVSUBST_FILTER=PORT
ENV PORT=8080

# Publier UNIQUEMENT les assets du site public
COPY index.html /usr/share/nginx/html/index.html
COPY Style.css /usr/share/nginx/html/Style.css
COPY Script.js /usr/share/nginx/html/Script.js
COPY robots.txt /usr/share/nginx/html/robots.txt
COPY ["Voiturer ABC", "/usr/share/nginx/html/Voiturer ABC"]

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
