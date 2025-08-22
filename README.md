# Express + Nginx Load Balancer with Docker

A simple load-balanced Express.js application using Nginx as a reverse proxy, all containerized with Docker Compose.

## 🏗️ Architecture

- **2 Express containers** running on ports 4000 and 4001
- **Nginx load balancer** on port 80 distributing traffic
- **Docker Compose** orchestrating all services

## 📁 Project Structure

```
express-nginx-docker/
├── docker-compose.yml          # Container orchestration
├── app/
│   ├── package.json           # Node.js dependencies
│   ├── server.js              # Express application
│   └── Dockerfile             # App container definition
└── nginx/
    └── nginx.conf             # Nginx configuration
```

## 🚀 Quick Start

### Prerequisites
- Docker Desktop installed and running
- Port 80 available (or modify the port mapping)

### Run the Application

1. **Clone or download this project**

2. **Build and start all services:**
   ```bash
   docker compose up --build -d
   ```

3. **Test the load balancer:**
   ```bash
   curl http://localhost/
   ```

   You should see responses alternating between `app1` and `app2`.

### Useful Commands

- **View running containers:**
  ```bash
  docker compose ps
  ```

- **View logs:**
  ```bash
  docker logs express_app1
  docker logs express_app2
  docker logs nginx_lb
  ```

- **Stop all services:**
  ```bash
  docker compose down
  ```

- **Rebuild and restart:**
  ```bash
  docker compose up --build
  ```

## 🔧 Configuration

### Load Balancing
The Nginx configuration uses **round-robin** load balancing by default. You can modify `nginx/nginx.conf` to use different algorithms:

- **IP Hash (sticky sessions):** Uncomment `# ip_hash;` in the upstream block
- **Least connections:** Add `least_conn;` to the upstream block

### Port Configuration
- **Nginx:** Exposed on port 80 (configurable in `docker-compose.yml`)
- **Express apps:** Internal ports 4000 and 4001
- **Windows users:** If port 80 requires admin privileges, change the port mapping to `"8080:80"` and access via `http://localhost:8080`

## 🧪 Testing Load Balancing

Run multiple requests to see load distribution:

```bash
# Multiple requests
for i in {1..6}; do curl http://localhost/; echo; done
```

Expected output alternates between:
```json
{"message":"Hello from Express!","app":"app1","port":"4000","time":"..."}
{"message":"Hello from Express!","app":"app2","port":"4001","time":"..."}
```

## 📝 API Endpoints

- **GET /** - Returns app info including which instance handled the request

## 🛠️ Development

### Adding More App Instances

1. Add a new service in `docker-compose.yml`:
   ```yaml
   app3:
     build:
       context: ./app
     container_name: express_app3
     environment:
       - PORT=4002
       - APP_NAME=app3
     networks:
       - appnet
   ```

2. Update `nginx/nginx.conf` upstream block:
   ```nginx
   upstream express_upstream {
     server app1:4000;
     server app2:4001;
     server app3:4002;
   }
   ```

### Modifying the Express App

Edit `app/server.js` and rebuild:
```bash
docker compose up --build
```

## 🔍 Troubleshooting

- **Port 80 in use:** Change to a different port like `"8080:80"`
- **Containers won't start:** Check logs with `docker compose logs`
- **Load balancing not working:** Verify all app containers are healthy with `docker compose ps`

## 📦 Built With

- **Express.js** - Web framework
- **Nginx** - Load balancer & reverse proxy
- **Docker & Docker Compose** - Containerization
- **Node.js 20 Alpine** - Runtime environment
