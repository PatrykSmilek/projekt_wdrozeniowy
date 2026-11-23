FROM node:20-alpine

WORKDIR /usr/src/app

COPY backend/package*.json ./
RUN npm install --production

COPY backend ./backend
COPY index.html ./public/index.html
COPY style.css ./public/style.css
COPY js ./public/js
COPY frontend ./public/frontend
COPY assets ./public/assets
EXPOSE 3000
CMD ["node", "backend/server.js"]
