# 1. Use the official lightweight Node.js Alpine base image
FROM node:22-alpine

WORKDIR /app/backend

COPY backend/package*.json ./

RUN npm install
RUN ln -s /app/backend/node_modules /app/node_modules

COPY backend/ ./
COPY shared/ ../shared/
COPY tsconfig.base.json ../tsconfig.base.json

RUN npm run build

EXPOSE 3000

CMD ["node", "dist/backend/src/server.js"]