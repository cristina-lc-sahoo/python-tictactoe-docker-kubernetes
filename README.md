# Tic-Tac-Toe — Python, FastAPI, Docker & Kubernetes

A simple Tic-Tac-Toe web application built with Python and FastAPI, containerized with Docker, and deployed locally with Kubernetes.

## Features

- Interactive two-player Tic-Tac-Toe game
- Python game logic
- FastAPI backend
- HTML, CSS, and JavaScript frontend
- REST API endpoints for making moves and resetting the game
- Health check endpoint

## Technology Stack

- **Backend:** Python, FastAPI
- **Frontend:** HTML, CSS, JavaScript
- **Containerization:** Docker
- **Orchestration:** Kubernetes
- **Local Kubernetes environment:** k3d
- **API testing:** curl

## Project Structure

```text
tictactoe/
├── app/
│   ├── main.py
│   ├── game.py
│   └── static/
│       ├── index.html
│       ├── style.css
│       └── script.js
├── tests/
├── Dockerfile
├── requirements.txt
└── deployment.yaml
```

## Run Locally

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI application:

```bash
python -m uvicorn app.main:app --reload
```

Open the application:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

## Run with Docker

Build the Docker image:

```bash
docker build -t tictactoe:latest .
```

Run the container:

```bash
docker run -d -p 8000:8000 --name tictactoe-app tictactoe:latest
```

Check the health endpoint:

```bash
curl http://localhost:8000/health
```

Stop and remove the container:

```bash
docker stop tictactoe-app
docker rm tictactoe-app
```

## Run with Kubernetes

Apply the Kubernetes configuration:

```bash
kubectl apply -f deployment.yaml
```

Check the deployment:

```bash
kubectl get pods
kubectl get services
```

Forward the service port:

```bash
kubectl port-forward service/tictactoe 8000:8000
```

Open http://localhost:8000.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Serves the game interface |
| GET | `/health` | Application health check |
| POST | `/api/move` | Submits a player's move |
| POST | `/api/reset` | Resets the game |

## Project Goals

This project demonstrates practical experience building a Python web application, connecting a frontend to a REST API, containerizing an application with Docker, and running it in a local Kubernetes environment.
