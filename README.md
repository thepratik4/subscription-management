# SubsFlow - Subscription Management System

SubsFlow is a full-stack subscription management platform built using **React (TypeScript + Vite)** for the frontend, **Spring Boot** for the backend, and **MongoDB** as the database. It allows users to browse and purchase subscription plans and permits administrators to manage users, plans, and active subscriptions.

---

## 🚀 Features

### 👤 User Interface
- **Modern Landing Page:** Responsive design showcasing features, pricing, and FAQs.
- **Authentication Portal:** Secure registration and login with encrypted passwords.
- **User Dashboard:** 
  - View details of active subscription plans.
  - Subscribe to new plans, upgrade, downgrade, or cancel existing ones.
  - Interactive charts/visualizations of subscription costs and history.
- **Admin Dashboard:**
  - View all registered users and their details.
  - Analytics on subscriptions, total revenue, and active plan metrics.
  - Full CRUD operations on Subscription Plans (Create, Read, Update, Delete).

### ⚙️ Backend Services
- **RESTful API Design:** Clean endpoints for authentication, profile updates, plan CRUD, and subscription tracking.
- **Spring Security:** Decoupled security configuration with Bcrypt password hashing.
- **MongoDB Integration:** Spring Data MongoDB documents mapping users, roles, subscription records, and plans.
- **CORS Configuration:** Setup for seamless frontend-backend communication.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, TypeScript, Tailwind CSS, Axios, Lucide Icons, React Router |
| **Backend** | Spring Boot, Java 17, Gradle, Spring Data MongoDB, Spring Security, Lombok |
| **Database** | MongoDB |

---

## 💻 Directory Structure

```text
Subscription-Management/
├── backend/                  # Spring Boot application
│   ├── src/main/java/        # Java package structure (controllers, models, services, repositories)
│   ├── src/main/resources/   # Application properties (database configs, port settings)
│   ├── build.gradle          # Build and dependencies declaration
│   └── gradlew / gradlew.bat # Gradle wrapper scripts
├── frontend/                 # React web application
│   ├── src/pages/            # Dashboard, Auth, and Landing UI pages
│   ├── src/api/              # Axios configuration and API request modules
│   ├── package.json          # Frontend packages and scripts
│   └── vite.config.ts        # Vite compiler configurations
└── README.md                 # System overview and run guides
```

---

## 🏁 Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- **Node.js** (v18 or higher)
- **Java Development Kit (JDK)** (v17 or higher)
- **MongoDB** (running locally on port `27017`) or **Docker Desktop**

---

### Step-by-Step Setup

#### 1. Database Configuration
By default, the backend connects to MongoDB at `mongodb://localhost:27017/subsflow_db`. 

If you have Docker installed, you can start a MongoDB container quickly:
```powershell
docker run -d --name mongodb -p 27017:27017 mongo:latest
```
Alternatively, start your local MongoDB service:
- **Windows:** Run `Start-Service -Name "MongoDB"` in PowerShell as Administrator.
- **macOS / Linux:** Run `brew services start mongodb-community` or `sudo systemctl start mongod`.

---

#### 2. Run the Backend (Spring Boot)
1. Open a terminal and navigate to the `backend` folder:
   ```powershell
   cd backend
   ```
2. Configure your `JAVA_HOME` environment variable to point to your JDK installation. For example:
   - **PowerShell (Temporary):** `$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"`
   - **PowerShell (Permanent):** `[Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Java\jdk-17", "User")` (Requires terminal restart)
3. Start the server:
   ```powershell
   ./gradlew bootRun
   ```

The backend server will run at `http://localhost:8080`.

---

#### 3. Run the Frontend (Vite)
1. Open a new terminal and navigate to the `frontend` folder:
   ```powershell
   cd frontend
   ```
2. Install the node packages:
   ```powershell
   npm install
   ```
3. Start the frontend developer environment:
   ```powershell
   npm run dev
   ```

Open your browser and navigate to **`http://localhost:5173`** to access SubsFlow.

---

## 🔒 Security & CORS
The backend [SecurityConfig.java](backend/src/main/java/com/example/demo/config/SecurityConfig.java) permits all HTTP requests for standard API access and has a built-in CORS policy configured to allow incoming requests from Vite's local dev server (`http://localhost:5173`).

---

## 🔌 API Endpoints Reference

### Authentication
- `POST /api/auth/register` - Create a new user account.
- `POST /api/auth/login` - Login to obtain access configuration (JWT/Credentials).

### Plans (CRUD)
- `GET /api/plans` - Retrieve all available plans.
- `POST /api/plans` - Create a new subscription plan *(Admin)*.
- `PUT /api/plans/{id}` - Update a subscription plan *(Admin)*.
- `DELETE /api/plans/{id}` - Delete a subscription plan *(Admin)*.

### Subscriptions
- `GET /api/subscriptions` - View current user's subscriptions.
- `POST /api/subscriptions` - Purchase/Subscribe to a plan.
- `PUT /api/subscriptions/{id}` - Modify or upgrade a subscription.
- `DELETE /api/subscriptions/{id}` - Cancel a subscription.

### Admin Tools
- `GET /api/admin/users` - List all registered users.
- `GET /api/admin/stats` - Fetch overall application subscription analytics.
