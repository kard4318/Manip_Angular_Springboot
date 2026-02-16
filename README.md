# 🏦 Manip - Bank Account Management System

A full-stack CRUD REST application demonstrating modern web development using **Spring Boot 2.7** and **Angular 8**.

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-2.7.18-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Angular](https://img.shields.io/badge/Angular-8.2.14-red.svg)](https://angular.io/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-blue.svg)](https://www.mysql.com/)

## 📋 Table of Contents
- [Project Overview](#-project-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Prerequisites](#-prerequisites)
- [Installation Guide](#-installation-guide)
- [Project Structure](#-project-structure)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Testing](#-testing)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)

---

## 📖 Project Overview

**Manip** is a simple yet comprehensive Bank Account Management System that demonstrates:
- RESTful API design principles
- Full CRUD operations (Create, Read, Update, Delete)
- Angular Single Page Application (SPA) architecture
- Frontend-Backend communication via HTTP
- MySQL database integration with JPA/Hibernate
- Exception handling and validation
- Responsive UI with Bootstrap 4

### 🎯 What You Can Do:
- ✅ Create new bank accounts
- ✅ View all accounts in a list
- ✅ View detailed information for a specific account
- ✅ Update account information
- ✅ Delete accounts

---

## ⭐ Features

### Backend Features
- RESTful API with proper HTTP methods
- JPA/Hibernate ORM for database operations
- Global exception handling
- CORS enabled for Angular integration
- MySQL database with auto-table creation
- DevTools for hot reload during development

### Frontend Features
- Responsive Single Page Application (SPA)
- Component-based architecture
- Service layer for API communication
- Routing with Angular Router
- Bootstrap 4 for modern UI
- Form validation

---

## 🛠️ Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Java | 11+ | Programming Language |
| Spring Boot | 2.7.18 | Backend Framework |
| Spring Data JPA | 2.7.18 | Data Persistence |
| MySQL | 8.0+ | Relational Database |
| Maven | 3.6+ | Build Tool |
| Hibernate | 5.6.15 | ORM Framework |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Angular | 8.2.14 | Frontend Framework |
| TypeScript | 3.5.3 | Programming Language |
| Bootstrap | 4.6.2 | CSS Framework |
| RxJS | 6.4.0 | Reactive Programming |
| Node.js | 16.x / 22.x | Runtime Environment |

---

## 📦 Prerequisites

Before running this application, ensure you have the following installed:

### Required Software

#### 1. **Java Development Kit (JDK)**
- **Version:** JDK 11 or higher (JDK 17 or 21 recommended)
- **Download:** [Oracle JDK](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://adoptium.net/)
- **Verify Installation:**
  ```bash
  java -version
  ```
  Expected output: `java version "11.0.x"` or higher

#### 2. **Node.js and npm**
- **Version:** Node.js 16.x (Angular 8 compatible) or 22.x with legacy OpenSSL
- **Download:** [Node.js Official Website](https://nodejs.org/)
- **Verify Installation:**
  ```bash
  node -v
  npm -v
  ```
  Expected output: `v16.x.x` or `v22.x.x` and `8.x.x` or higher

#### 3. **MySQL Database**
- **Version:** MySQL 8.0 or higher
- **Download:** [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)
- **Alternatives:** 
  - [MySQL Workbench](https://dev.mysql.com/downloads/workbench/) (GUI tool)
  - [XAMPP](https://www.apachefriends.org/) (includes MySQL)
  - [Docker MySQL](https://hub.docker.com/_/mysql) (containerized)

#### 4. **Maven** (Optional - included via wrapper)
- **Version:** Maven 3.6+ (optional, project includes Maven wrapper)
- **Download:** [Apache Maven](https://maven.apache.org/download.cgi)
- **Verify Installation:**
  ```bash
  mvn -version
  ```

#### 5. **Angular CLI** (Optional - included in node_modules)
- **Version:** Angular CLI 8.3.x
- **Install globally:**
  ```bash
  npm install -g @angular/cli@8
  ```

### Optional Tools
- **IDE:** IntelliJ IDEA, Eclipse, or VS Code with extensions
- **API Testing:** Postman, Insomnia, or VS Code REST Client
- **Git:** For version control

---

## 📥 Installation Guide

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/Manip.git
cd Manip
```

### Step 2: MySQL Database Setup

#### Option A: Using MySQL Command Line
1. **Start MySQL Service**
   ```bash
   # Windows (PowerShell as Administrator)
   Start-Service MySQL80
   
   # macOS/Linux
   sudo systemctl start mysql
   # or
   sudo service mysql start
   ```

2. **Create Database**
   ```bash
   mysql -u root -p
   ```
   ```sql
   CREATE DATABASE manip_db;
   SHOW DATABASES;
   EXIT;
   ```

#### Option B: Using MySQL Workbench (GUI)
1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Execute: `CREATE DATABASE manip_db;`

#### Option C: Auto-Create (Recommended)
The application is configured to auto-create the database on first run. Just ensure MySQL is running!

### Step 3: Configure Database Connection

1. Navigate to: `backend/src/main/resources/application.properties`
2. Update MySQL credentials:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YourMySQLPassword
   ```
   > **Note:** Default password is `root`. Change it to match your MySQL installation.

### Step 4: Install Backend Dependencies
```bash
cd backend
# Maven automatically downloads dependencies during first build
```

### Step 5: Install Frontend Dependencies
```bash
cd frontend
npm install
```

> **Note:** If you see deprecation warnings, that's normal for Angular 8. The app will still work.

---

## 📂 Project Structure

```
Manip/
│
├── 📁 backend/                    # Spring Boot REST API
│   ├── 📁 src/main/java/com/manip/
│   │   ├── 📁 controller/
│   │   │   └── AccountController.java      # REST endpoints
│   │   ├── 📁 model/
│   │   │   └── Account.java                # Entity class
│   │   ├── 📁 repository/
│   │   │   └── AccountRepository.java      # JPA repository
│   │   ├── 📁 exception/
│   │   │   ├── ResourceNotFoundException.java
│   │   │   └── GlobalExceptionHandler.java
│   │   └── ManipApplication.java           # Main application
│   │
│   ├── 📁 src/main/resources/
│   │   └── application.properties          # Database config
│   │
│   ├── 📁 .mvn/wrapper/                    # Maven wrapper
│   ├── pom.xml                             # Maven dependencies
│   └── mvnw.cmd                            # Maven wrapper script
│
├── 📁 frontend/                   # Angular 8 SPA
│   ├── 📁 src/app/
│   │   ├── 📁 account-list/               # List component
│   │   ├── 📁 create-account/             # Create component
│   │   ├── 📁 update-account/             # Update component
│   │   ├── 📁 account-details/            # Details component
│   │   ├── account.service.ts             # HTTP service
│   │   ├── account.ts                     # Model interface
│   │   ├── app-routing.module.ts          # Routes
│   │   ├── app.module.ts                  # Main module
│   │   └── app.component.ts               # Root component
│   │
│   ├── angular.json                        # Angular CLI config
│   ├── package.json                        # npm dependencies
│   └── tsconfig.json                       # TypeScript config
│
├── README.md                               # This file
└── .gitignore                              # Git ignore rules
```

---

## 🚀 Running the Application

### Option 1: Manual Start (Recommended for Development)

#### Terminal 1: Start Backend Server

```bash
# Navigate to backend directory
cd backend

# Windows
.\mvnw.cmd spring-boot:run

# macOS/Linux
./mvnw spring-boot:run
```

**Expected Output:**
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::               (v2.7.18)

...
Started ManipApplication in 3.456 seconds
Tomcat started on port(s): 8081 (http)
```

✅ **Backend is now running at:** `http://localhost:8081`

#### Terminal 2: Start Frontend Server

```bash
# Navigate to frontend directory (in a NEW terminal)
cd frontend

# Option A: Using npm (Recommended - includes OpenSSL fix)
npm start

# Option B: Using Angular CLI directly
# First, set environment variable for Node.js 17+ compatibility
$env:NODE_OPTIONS="--openssl-legacy-provider"
ng serve

# Or as a one-line command
$env:NODE_OPTIONS="--openssl-legacy-provider"; ng serve
```

**Expected Output:**
```
** Angular Live Development Server is listening on localhost:4200 **

✔ Compiled successfully.
```

✅ **Frontend is now running at:** `http://localhost:4200`

> **Note:** If using Node.js 17+, the `--openssl-legacy-provider` flag is required for Angular 8 compatibility. The `npm start` command includes this automatically.

### Option 2: Using IDE

#### IntelliJ IDEA / Spring Tool Suite
1. Import `backend` folder as Maven project
2. Right-click `ManipApplication.java` → Run
3. Open terminal in `frontend` folder → `npm start`

#### VS Code
1. Open `backend` folder in terminal → `.\mvnw.cmd spring-boot:run`
2. Open `frontend` folder in terminal → `npm start`

---

## 🌐 Accessing the Application

Once both servers are running:

1. **Open your browser**
2. **Navigate to:** `http://localhost:4200`
3. **You should see:** Bank Account Management System homepage

### Application URLs
| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:4200 | Angular UI |
| Backend API | http://localhost:8081/api/v1/accounts | REST endpoints |
| MySQL | localhost:3306 | Database |

---

## 📡 API Documentation

### Base URL
```
http://localhost:8081/api/v1
```

### Endpoints

#### 1. Get All Accounts
```http
GET /accounts
```
**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "cin": "AB123456",
    "accountNumber": "ACC001",
    "agency": "Main Branch",
    "amount": 5000
  }
]
```

#### 2. Get Account by ID
```http
GET /accounts/{id}
```
**Response:** `200 OK`
```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "cin": "AB123456",
  "accountNumber": "ACC001",
  "agency": "Main Branch",
  "amount": 5000
}
```

#### 3. Create Account
```http
POST /accounts
Content-Type: application/json
```
**Request Body:**
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "cin": "CD789012",
  "accountNumber": "ACC002",
  "agency": "Downtown",
  "amount": 10000
}
```
**Response:** `200 OK`

#### 4. Update Account
```http
PUT /accounts/{id}
Content-Type: application/json
```
**Request Body:**
```json
{
  "firstName": "Jane",
  "lastName": "Smith Updated",
  "cin": "CD789012",
  "accountNumber": "ACC002",
  "agency": "Uptown",
  "amount": 15000
}
```
**Response:** `200 OK`

#### 5. Delete Account
```http
DELETE /accounts/{id}
```
**Response:** `200 OK`
```json
{
  "deleted": true
}
```

---

## 🧪 Testing

### Manual Testing via UI

1. **Create Account**
   - Click "Add Account"
   - Fill in: First Name, Last Name, CIN, Account Number, Agency, Amount
   - Click "Submit"
   - Verify account appears in list

2. **View Accounts**
   - Navigate to "Account List"
   - Verify all accounts are displayed

3. **View Details**
   - Click "View" button on any account
   - Verify all fields are displayed correctly

4. **Update Account**
   - Click "Update" button
   - Modify any fields
   - Click "Submit"
   - Verify changes are reflected

5. **Delete Account**
   - Click "Delete" button
   - Verify account is removed from list

### Testing with Postman/PowerShell

#### PowerShell Examples:
```powershell
# Get all accounts
Invoke-RestMethod -Uri "http://localhost:8081/api/v1/accounts" -Method Get

# Create account
$body = @{
    firstName = "Test"
    lastName = "User"
    cin = "TEST123"
    accountNumber = "ACC999"
    agency = "Test Branch"
    amount = 1000
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8081/api/v1/accounts" -Method Post -Body $body -ContentType "application/json"

# Get account by ID
Invoke-RestMethod -Uri "http://localhost:8081/api/v1/accounts/1" -Method Get

# Delete account
Invoke-RestMethod -Uri "http://localhost:8081/api/v1/accounts/1" -Method Delete
```

### Database Verification
```sql
mysql -u root -p
USE manip_db;
SELECT * FROM accounts;
```

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. **Port 8080/8081 Already in Use**
**Error:** `Port 8080 was already in use`

**Solution:**
```bash
# Windows - Find process using port
netstat -ano | findstr :8081

# Kill the process (replace PID with actual ID)
taskkill /PID <PID> /F

# Or change port in application.properties
server.port=8082
```

#### 2. **MySQL Connection Failed**
**Error:** `Communications link failure`

**Solutions:**
- Verify MySQL is running: `Get-Service MySQL*` (Windows)
- Check credentials in `application.properties`
- Ensure database exists: `SHOW DATABASES;`
- Test connection: `mysql -u root -p`

#### 3. **Node.js OpenSSL Error**
**Error:** `error:0308010C:digital envelope routines::unsupported`

**This occurs with Node.js 17+ when using Angular 8.**

**Solutions:**

**Option A: Use npm start (Recommended)**
```bash
npm start
# The fix is already included in package.json
```

**Option B: Use ng serve with environment variable**
```powershell
# Set for current session
$env:NODE_OPTIONS="--openssl-legacy-provider"
ng serve

# Or as one command
$env:NODE_OPTIONS="--openssl-legacy-provider"; ng serve
```

**Option C: Set globally (permanent)**
```powershell
# Run PowerShell as Administrator
[System.Environment]::SetEnvironmentVariable('NODE_OPTIONS', '--openssl-legacy-provider', 'User')
# Restart PowerShell, then just use: ng serve
```

#### 4. **npm Install Fails**
**Solutions:**
```bash
# Clear cache
npm cache clean --force

# Delete and reinstall
rm -r node_modules
rm package-lock.json
npm install
```

#### 5. **Angular Compilation Errors**
**Error:** Property is private

**Solution:** Already fixed - use public methods in templates

#### 6. **CORS Errors**
**Error:** `Access-Control-Allow-Origin`

**Solution:** Backend already configured with:
```java
@CrossOrigin(origins = "http://localhost:4200")
```

#### 7. **Database Table Not Created**
**Solution:**
- Check `spring.jpa.hibernate.ddl-auto=update` in application.properties
- Manually create table:
```sql
CREATE TABLE accounts (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  cin VARCHAR(255) NOT NULL,
  account_number VARCHAR(255) UNIQUE NOT NULL,
  agency VARCHAR(255) NOT NULL,
  amount BIGINT NOT NULL
);
```

---

## 🎯 Usage Tips

### Development Workflow
1. Start both servers (backend + frontend)
2. Make changes to code
3. Backend: Auto-reloads with Spring DevTools
4. Frontend: Auto-recompiles with Webpack dev server
5. Refresh browser to see changes

### Best Practices
- Always start backend before frontend
- Check console logs for errors
- Use browser DevTools Network tab to debug API calls
- Keep MySQL running during development

### Database Management
```sql
-- View all accounts
SELECT * FROM accounts;

-- Count accounts
SELECT COUNT(*) FROM accounts;

-- Clear all data
TRUNCATE TABLE accounts;

-- Drop database (be careful!)
DROP DATABASE manip_db;
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

---

## 📄 License

This project is for educational purposes as part of a Spring Boot + Angular course.

---

## 👤 Author

Developed as a demonstration project for learning full-stack web development.

---

## 📞 Support

If you encounter issues:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Verify all prerequisites are installed correctly
3. Ensure MySQL is running
4. Check that ports 4200 and 8081 are available

---

## 🎓 Learning Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Angular Documentation](https://v8.angular.io/docs)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [REST API Best Practices](https://restfulapi.net/)

---

**Happy Coding! 🚀**
