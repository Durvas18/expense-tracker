# Expense Tracker Web App

A complete, production-ready Full-Stack Expense Tracker.

## Tech Stack
-   **Frontend:** React.js (Vite) + Tailwind CSS, React Router, Context API
-   **Backend:** Node.js + Express.js
-   **Database:** PostgreSQL
-   **Authentication:** JWT + bcrypt
-   **Containerization:** Docker + Docker Compose

## Features
-   User Authentication (Register/Login) with JWT.
-   Secured, user-scoped endpoints (Users can only see/modify their own data).
-   Interactive Dashboard with total income, total expense, and balance calculations.
-   Full CRUD features for transactions (Add, View, Edit, Delete).
-   Filter transactions by Type and Category.
-   Fully responsive, dark-mode styling with Tailwind CSS & glassmorphism effects.

## Local Setup (Without Docker)

### Prerequisites
- Node.js (v18+)
- PostgreSQL (Ensure it's running locally)

### 1. Database Setup
Create a local PostgreSQL database named `expensedb`. The server will handle table creation automatically upon start.

### 2. Backend Setup
1. `cd server`
2. Configure `.env`:
    ```env
    PORT=5000
    DB_HOST=localhost
    DB_PORT=5432
    DB_USER=your_postgres_user
    DB_PASSWORD=your_postgres_password
    DB_NAME=expensedb
    JWT_SECRET=yoursupersecretkey
    ```
3. Run `npm install`
4. Run `npm run dev`

### 3. Frontend Setup
1. `cd client`
2. Configure `.env`:
    ```env
    VITE_API_URL=http://localhost:5000
    ```
3. Run `npm install`
4. Run `npm run dev`

## Docker Setup (Local)
1. Ensure Docker Desktop is running.
2. In the root directory, simply run:
    ```bash
    docker-compose up --build
    ```
3. Access the Client at `http://localhost:3000`
4. Access the API at `http://localhost:5000`

## AWS EC2 Deployment Guide

1.  **Launch an EC2 Instance:**
    - Choose Ubuntu Server 22.04 LTS.
    - Instance type: t2.micro (Free Tier eligible) is fine for testing.
    - Configure Security Group to allow inbound traffic on:
        - Port 22 (SSH)
        - Port 80 (HTTP) - Optional if routing 3000 through Nginx later
        - Port 3000 (React Client)
        - Port 5000 (Express API)

2.  **SSH into your instance:**
    ```bash
    ssh -i /path/to/your-key.pem ubuntu@<your-ec2-ip>
    ```

3.  **Install Docker & Docker Compose:**
    ```bash
    sudo apt update
    sudo apt install docker.io
    sudo systemctl start docker
    sudo systemctl enable docker
    sudo usermod -aG docker ubuntu
    
    # Reload group (or logout and log back in)
    newgrp docker

    # Install Docker Compose
    sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
    ```

4.  **Clone your code:**
    ```bash
    git clone <your-repo-url> expense-tracker
    cd expense-tracker
    ```

5.  **Configure Environment Variables:**
    - Adjust `server/.env` if you need a stronger DB password or JWT secret.
    - Inside `client/.env`, update `VITE_API_URL` to point to your EC2 public IP or domain:
      ```env
      VITE_API_URL=http://<YOUR-EC2-PUBLIC-IP>:5000
      ```

6.  **Build and Run:**
    ```bash
    docker-compose up -d --build
    ```

7.  **Access the Application:**
    - Your app should now be live at `http://<YOUR-EC2-PUBLIC-IP>:3000`
