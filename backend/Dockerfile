FROM node:22-alpine

WORKDIR /app

# Install the backend and shared workspaces from the root lockfile
COPY package.json package-lock.json ./
COPY backend/package.json backend/
COPY frontend/package.json frontend/
COPY shared/package.json shared/
RUN npm ci -w backend -w shared

COPY tsconfig.base.json ./
COPY shared/ shared/
COPY backend/ backend/

WORKDIR /app/backend
RUN npm run build

EXPOSE 3000

CMD ["node", "--enable-source-maps", "dist/server.js"]