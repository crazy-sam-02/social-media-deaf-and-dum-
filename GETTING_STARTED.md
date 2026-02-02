# Quick Start Guide - Hearconet Application

## 🚀 Getting Started with Docker

### Prerequisites

1. **Install Docker Desktop**
   - Download: https://www.docker.com/products/docker-desktop
   - Install and start Docker Desktop
   - Verify installation: Open terminal and run `docker --version`

### Method 1: Using Quick Start Script (Easiest)

#### Windows (PowerShell)

```powershell
.\docker-run.ps1
```

#### Windows (Command Prompt)

```cmd
docker-run.bat
```

Select option 1 for production or option 2 for development mode.

### Method 2: Using Docker Compose Commands

#### Production Mode (Detached/Background)

```bash
docker-compose up -d --build
```

Access the application:

- Frontend: http://localhost:8081
- Backend API: http://localhost:5000
- MongoDB: mongodb://localhost:27017

#### Development Mode (With Hot Reload)

```bash
docker-compose -f docker-compose.dev.yml up --build
```

Press `Ctrl+C` to stop.

### Method 3: Manual Local Development (Without Docker)

#### 1. Install Dependencies

**Backend:**

```bash
cd Backend
npm install
```

**Frontend:**

```bash
cd Hearconet
npm install
```

#### 2. Setup Environment Variables

Copy `.env.example` to `.env` in Backend folder and fill in your values:

```bash
cd Backend
copy .env.example .env
```

Edit `.env` with your actual API keys and secrets.

#### 3. Start MongoDB

Download and install MongoDB Community Server or use MongoDB Atlas.

#### 4. Start Backend

```bash
cd Backend
npm run dev
```

Backend will run on http://localhost:5000

#### 5. Start Frontend

```bash
cd Hearconet
npm start
```

Press `w` to open in web browser.

## 📋 Common Docker Commands

### View Running Containers

```bash
docker ps
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

### Stop Application

```bash
docker-compose down
```

### Restart Services

```bash
docker-compose restart
```

### Clean Up Everything

```bash
# Remove containers and volumes
docker-compose down -v

# Remove all unused Docker data
docker system prune -a
```

### Access Container Shell

```bash
# Backend container
docker exec -it hearconet-backend sh

# Frontend container
docker exec -it hearconet-frontend sh

# MongoDB shell
docker exec -it hearconet-mongodb mongosh
```

### View Container Resource Usage

```bash
docker stats
```

## 🔧 Troubleshooting

### Port Already in Use

**Problem:** Error: "port is already allocated"

**Solution:**

```bash
# Windows - Kill process on port
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use different ports in docker-compose.yml
```

### MongoDB Connection Error

**Problem:** Backend can't connect to MongoDB

**Solution:**

1. Check if MongoDB container is running: `docker ps`
2. Check MongoDB logs: `docker-compose logs mongodb`
3. Verify MONGO_URI in docker-compose.yml

### Frontend Not Loading

**Problem:** Frontend shows blank page or errors

**Solution:**

1. Check frontend logs: `docker-compose logs frontend`
2. Clear browser cache
3. Rebuild frontend: `docker-compose build frontend`
4. Check if backend is running: http://localhost:5000

### Permission Denied (Linux/Mac)

**Problem:** Permission denied when running Docker commands

**Solution:**

```bash
# Add user to docker group
sudo usermod -aG docker $USER

# Log out and back in, or restart Docker
```

### Container Keeps Restarting

**Solution:**

1. Check logs: `docker-compose logs <service-name>`
2. Check environment variables
3. Verify all dependencies are installed
4. Check for port conflicts

## 🎯 Development Workflow

### Making Changes

**Backend:**

1. Edit files in `Backend/` folder
2. If using dev mode, changes auto-reload
3. If using production mode, rebuild: `docker-compose restart backend`

**Frontend:**

1. Edit files in `Hearconet/` folder
2. Changes should hot-reload automatically
3. If not, rebuild: `docker-compose restart frontend`

### Adding New Dependencies

**Backend:**

```bash
cd Backend
npm install <package-name>

# Rebuild container
docker-compose build backend
docker-compose up -d backend
```

**Frontend:**

```bash
cd Hearconet
npm install <package-name>

# Rebuild container
docker-compose build frontend
docker-compose up -d frontend
```

## 📦 Production Deployment

### Build for Production

```bash
docker-compose build
```

### Deploy to Server

1. Copy docker-compose.yml and project files to server
2. Set production environment variables
3. Run: `docker-compose up -d`
4. Configure reverse proxy (nginx) for HTTPS
5. Set up SSL certificates (Let's Encrypt)

### Environment Variables for Production

```env
NODE_ENV=production
MONGO_URI=mongodb://mongodb:27017/deaf-assist-app
JWT_SECRET=<strong-random-secret>
# Use production API keys
```

## 🔒 Security Best Practices

1. Never commit `.env` files to Git
2. Use strong JWT secrets
3. Enable HTTPS in production
4. Use MongoDB authentication
5. Implement rate limiting
6. Keep dependencies updated
7. Use environment-specific configs

## 📊 Monitoring

### Check Application Health

**Backend:**

```bash
curl http://localhost:5000/api/health
```

**Frontend:**

```bash
curl http://localhost:8081
```

**MongoDB:**

```bash
docker exec -it hearconet-mongodb mongosh --eval "db.adminCommand('ping')"
```

## 🆘 Getting Help

1. Check logs first: `docker-compose logs -f`
2. Verify all services are running: `docker ps`
3. Check environment variables: `docker-compose config`
4. Review README.Docker.md for detailed documentation
5. Open an issue on GitHub

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/)
- [MongoDB in Docker](https://hub.docker.com/_/mongo)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)

## ✅ Next Steps

1. ✅ Install Docker Desktop
2. ✅ Clone/Download the project
3. ✅ Run `docker-compose up --build`
4. ✅ Access http://localhost:8081
5. ✅ Start developing!

Happy coding! 🎉
