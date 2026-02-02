# Docker Setup for Hearconet Application

This application is containerized using Docker with separate services for Backend, Frontend, and MongoDB.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose installed (comes with Docker Desktop)

## Services

- **MongoDB**: Database server (Port 27017)
- **Backend**: Node.js/Express API server (Port 5000)
- **Frontend**: React Native Web/Expo application (Ports 8081, 19000-19002)

## Quick Start

### 1. Build and Start All Services

```bash
docker-compose up --build
```

Or run in detached mode (background):

```bash
docker-compose up -d --build
```

### 2. Stop All Services

```bash
docker-compose down
```

### 3. Stop and Remove Volumes (Clear Database)

```bash
docker-compose down -v
```

## Individual Service Management

### Start Only Backend and Database

```bash
docker-compose up mongodb backend
```

### Start Only Frontend

```bash
docker-compose up frontend
```

### Rebuild Specific Service

```bash
docker-compose build backend
docker-compose build frontend
```

## Access the Application

- **Frontend (Web)**: http://localhost:8081
- **Backend API**: http://localhost:5000
- **MongoDB**: mongodb://localhost:27017

## Development Mode

For development with hot-reload:

1. Update backend Dockerfile CMD to use nodemon:

   ```dockerfile
   CMD ["npm", "run", "dev"]
   ```

2. Rebuild and restart:
   ```bash
   docker-compose up --build backend
   ```

## Viewing Logs

### All Services

```bash
docker-compose logs -f
```

### Specific Service

```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

## Troubleshooting

### Port Already in Use

If ports are already in use, stop local services:

```bash
# Stop local MongoDB
net stop MongoDB

# Kill node processes
taskkill /F /IM node.exe
```

### Clear Everything and Restart

```bash
docker-compose down -v
docker system prune -a
docker-compose up --build
```

### Check Running Containers

```bash
docker ps
```

### Access Container Shell

```bash
docker exec -it hearconet-backend sh
docker exec -it hearconet-frontend sh
docker exec -it hearconet-mongodb mongosh
```

## Environment Variables

Environment variables are defined in `docker-compose.yml`. For production, use `.env` file:

Create `.env` file in root directory:

```env
# Backend
PORT=5000
MONGO_URI=mongodb://mongodb:27017/deaf-assist-app
JWT_SECRET=your-secret-key
GEMINI_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-cloudinary-secret
CLOUDINARY_API_KEY=your-cloudinary-key
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
NODE_ENV=production
```

Then update `docker-compose.yml` to use it:

```yaml
backend:
  env_file:
    - .env
```

## Production Deployment

For production, use optimized Dockerfiles:

1. Multi-stage builds
2. Non-root user
3. Production dependencies only
4. Environment-specific configs

## Useful Commands

```bash
# View container resource usage
docker stats

# Remove unused images
docker image prune -a

# View all volumes
docker volume ls

# Backup MongoDB data
docker exec hearconet-mongodb mongodump --out /backup

# Restore MongoDB data
docker exec hearconet-mongodb mongorestore /backup
```

## Notes

- MongoDB data is persisted in a Docker volume named `mongodb_data`
- Hot-reload is enabled for both frontend and backend in development mode
- Network `hearconet-network` allows inter-container communication
