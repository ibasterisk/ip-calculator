# 🌐 iBasterisk IP Calculator

[![Slovenčina](images/sk.png)](README.md) | [![English](images/en.png)](README_EN.md)

A web application for IPv4 network and subnet calculations, device capacity planning, and visualization of network calculations.

The application is built with HTML, CSS, and JavaScript and runs on a Linux server in a Docker container using the Nginx web server.

## 🧮 Features

- IPv4 address and subnet mask calculations.
- Display of network calculation results.
- Network device capacity planner.
- Binary AND operation visualization.
- Network subnet division.
- Step-by-step explanation of calculations.
- User interface language switching.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Docker and Docker Compose
- Nginx Alpine
- Git and GitHub

## 📁 Project Structure

```text
ip-calculator/
├── index.html
├── calculator.js
├── planner.js
├── visualizer.js
├── calculator.png
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── .gitignore
├── README.md
└── README_EN.md
```

**Main files:**

- `index.html` – application user interface.
- `calculator.js` – IPv4 network calculations.
- `planner.js` – device capacity planning.
- `visualizer.js` – binary calculations and subnet visualization.
- `calculator.png` – application image.
- `Dockerfile` – Docker image configuration.
- `docker-compose.yml` – service and network port configuration.

## 🐳 Installation with Docker Compose

### 1. Clone the Repository

```bash
git clone https://github.com/ibasterisk/ip-calculator.git
cd ip-calculator
```

### 2. Environment Configuration

```bash
cp .env.example .env
nano .env
```

Configure the server's network interface IP addresses in `.env`:

```dotenv
CALCULATOR_BIND_IP=10.10.8.6
TAILSCALE_BIND_IP=100.69.3.6
```

These addresses represent the current deployment and serve as examples. Adjust them to match the network configuration of another server.

The `.env` file is not included in the GitHub repository.
### 3. Start the Application

```bash
docker compose up -d --build
```

The application uses port **3120** and the Nginx web server.

### 4. Check Container Status

```bash
docker compose ps
```

On the current server, the application is accessible through the local network and Tailscale on port `3120`.

## 🔄 Updating the Application

```bash
git status
git pull --ff-only origin main
docker compose up -d --build
```

Check for local changes before updating. The production `.env` file remains outside Git.

## 🔐 Security

- The `.env` configuration file is not stored on GitHub.
- Backup directories matching `backup-*/` are excluded using `.gitignore`.
- Passwords, tokens, and private keys are not stored in the repository.
- Access to the application is restricted by binding to specific network interface IP addresses.
- Before updating, check the working tree using `git status`.

## 📝 Source Code Management

The project uses Git and a GitHub repository:

https://github.com/ibasterisk/ip-calculator

---

**Project:** iBasterisk IP Calculator

**Year:** 2026
