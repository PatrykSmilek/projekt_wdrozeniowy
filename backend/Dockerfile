FROM node:20-alpine

WORKDIR /usr/src/app

COPY backend/package*.json ./
RUN npm install --omit=dev

COPY backend ./backend
COPY frontend ./public
EXPOSE 3000
CMD ["node", "backend/src/server.js"]
