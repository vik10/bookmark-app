# Step 1: Build the frontend
FROM node:22-alpine AS builder
WORKDIR /app
# Install the frontend and shared workspaces from the root lockfile
COPY package.json package-lock.json ./
COPY backend/package.json backend/
COPY frontend/package.json frontend/
COPY shared/package.json shared/
RUN npm ci -w frontend -w shared
COPY tsconfig.base.json bookmark.json ./
COPY shared/ shared/
COPY frontend/ frontend/
RUN npm run build -w frontend

# Step 2: Serve using Nginx
FROM nginx:alpine
# Copy built static assets from the builder stage
COPY --from=builder /app/frontend/dist /usr/share/nginx/html

# Copy custom Nginx configuration for React SPA routing
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]