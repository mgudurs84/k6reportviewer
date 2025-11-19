# Docker Deployment Guide

This guide explains how to build and run the k6 Performance Report Viewer using Docker.

## Prerequisites

- Docker installed on your system
- Docker Compose (optional, for easier management)

## Building the Docker Image

```bash
docker build -t k6-report-viewer .
```

This creates a multi-stage Docker image:
1. **Build stage**: 
   - Installs all dependencies (including devDependencies)
   - Runs `npm run build` which creates:
     - `dist/public/` - Vite-built client assets (HTML, CSS, JS)
     - `dist/index.js` - Bundled Express server
2. **Production stage**: 
   - Installs only production dependencies
   - Copies built artifacts from build stage
   - Results in a lean production image

## Running the Container

### Basic Run

```bash
docker run -p 5000:5000 k6-report-viewer
```

The application will be available at `http://localhost:5000`

### Run with Custom Port

```bash
docker run -p 8080:5000 k6-report-viewer
```

Access at `http://localhost:8080`

### Run in Detached Mode

```bash
docker run -d -p 5000:5000 --name k6-viewer k6-report-viewer
```

### View Logs

```bash
docker logs k6-viewer
```

### Stop Container

```bash
docker stop k6-viewer
docker rm k6-viewer
```

## Docker Compose (Optional)

Create a `docker-compose.yml` file:

```yaml
version: '3.8'

services:
  k6-viewer:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

Run with:

```bash
docker-compose up -d
```

## Image Size Optimization

The Dockerfile uses Alpine Linux and multi-stage builds to keep the image size small:
- Development dependencies are not included in the final image
- Only production dependencies and compiled code are copied

## Environment Variables

You can pass environment variables when running:

```bash
docker run -p 5000:5000 \
  -e NODE_ENV=production \
  k6-report-viewer
```

## Testing the Build

To verify the Docker build works correctly:

```bash
# Build the image
docker build -t k6-report-viewer .

# Run the container
docker run -p 5000:5000 k6-report-viewer

# Test in your browser
# Open http://localhost:5000 and upload a k6 JSON file
```

## Troubleshooting

### Container won't start
Check logs: `docker logs k6-viewer`

Common issues:
- Missing dependencies: Rebuild the image
- Port conflicts: Use a different host port

### Port already in use
Change the host port: `docker run -p 3000:5000 k6-report-viewer`

### Build fails
Ensure you have the latest package.json and all dependencies are properly listed.

### Static assets not loading
The build process creates:
- `dist/index.js` - Server bundle
- `dist/public/` - Client assets

Both are required. Verify the build completes successfully.
