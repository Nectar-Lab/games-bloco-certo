# Dockerfile para servir o jogo Bloco Certo (HTML5 Export) via Nginx
FROM nginx:alpine

# Copia os arquivos da build web para o diretório de assets estáticos do Nginx
COPY docs/ /usr/share/nginx/html/

# Expõe a porta 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
