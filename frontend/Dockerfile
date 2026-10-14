# Step 1: Build the frontend
FROM node:22-alpine AS builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
RUN ln -s /app/frontend/node_modules /app/node_modules
COPY frontend/ ./
COPY shared/ ../shared/
COPY bookmark.json ../bookmark.json
COPY tsconfig.base.json ../tsconfig.base.json
RUN npm run build

# Step 2: Serve using Nginx
FROM nginx:alpine
# Copy built static assets from the builder stage
COPY --from=builder /app/frontend/dist /usr/share/nginx/html

# Copy custom Nginx configuration for React SPA routing
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]