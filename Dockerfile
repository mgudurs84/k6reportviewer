# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including devDependencies for build)
RUN npm ci

# Copy source code
COPY . .

# Build the application (creates dist/public for client and dist/index.js for server)
RUN npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

# Copy package files first
COPY --from=builder /app/package*.json ./

# Install production dependencies
RUN npm ci --production

# Copy built application from builder
# dist/public contains Vite-built client assets (HTML, CSS, JS)
# dist/index.js is the bundled Express server
COPY --from=builder /app/dist ./dist

# Expose port 5000
EXPOSE 5000

# Set production environment
ENV NODE_ENV=production

# Start the production server
CMD ["node", "dist/index.js"]
