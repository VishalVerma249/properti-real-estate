# Stage 1: Build the React Application
FROM node:20-alpine as build

WORKDIR /app

# Copy package configurations
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy full application code
COPY . ./

# Expose build args if required for the environment
ARG VITE_GOOGLE_CLIENT_ID
ENV VITE_GOOGLE_CLIENT_ID=$VITE_GOOGLE_CLIENT_ID

# Build the Vite application into static output
RUN npm run build

# Stage 2: Serve the Static Application using Nginx
FROM nginx:alpine

# Copy built assets from 'build' stage into Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Optional: Add custom NGINX conf to route SPA paths gracefully if necessary
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose standard HTTP port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
