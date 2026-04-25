FROM nginx:alpine

COPY html/index.html ./index.html
COPY css ./css
COPY js ./js

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
