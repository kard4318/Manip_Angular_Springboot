# Manip - Bank Account Management System

A full-stack CRUD application demonstrating REST API development using Spring Boot and Angular 8.

## Project Overview

This project is a simple Bank Account Management System that allows users to:
- Create a bank account
- Update a bank account
- View account details
- Delete a bank account
- List all bank accounts

## Technology Stack

### Backend
- **Spring Boot 2.7.18**
- **Spring Data JPA**
- **MySQL Database**
- **Maven**

### Frontend
- **Angular 8**
- **Bootstrap 4**
- **TypeScript**

## Project Structure

```
Manip/
├── backend/       → Spring Boot REST API
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/manip/
│   │   │   │   ├── controller/
│   │   │   │   ├── model/
│   │   │   │   ├── repository/
│   │   │   │   ├── exception/
│   │   │   │   └── ManipApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
└── frontend/      → Angular 8 SPA
    ├── src/
    │   ├── app/
    │   │   ├── account-list/
    │   │   ├── create-account/
    │   │   ├── update-account/
    │   │   ├── account-details/
    │   │   ├── account.service.ts
    │   │   ├── account.ts
    │   │   ├── app-routing.module.ts
    │   │   ├── app.module.ts
    │   │   └── app.component.ts
    │   └── environments/
    ├── angular.json
    └── package.json
```

## Prerequisites

Before running this application, make sure you have the following installed:

- **Java 11** or higher
- **Maven 3.x**
- **Node.js 10.x** or higher
- **npm 6.x** or higher
- **MySQL 8.x**
- **Angular CLI 8.x** (`npm install -g @angular/cli@8`)

## Database Setup

1. Install MySQL and start the MySQL service
2. Create a database (it will auto-create if configured):
   ```sql
   CREATE DATABASE manip_db;
   ```

3. Update database credentials in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/manip_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
   spring.datasource.username=root
   spring.datasource.password=root
   ```

## Backend Setup and Run

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

The backend API will start on **http://localhost:8080**

## Frontend Setup and Run

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Angular development server:
   ```bash
   npm start
   ```
   or
   ```bash
   ng serve
   ```

The frontend application will start on **http://localhost:4200**

## API Endpoints

The REST API exposes the following endpoints under `/api/v1/`:

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| GET    | /api/v1/accounts      | Get all accounts         |
| POST   | /api/v1/accounts      | Create a new account     |
| GET    | /api/v1/accounts/{id} | Get account by ID        |
| PUT    | /api/v1/accounts/{id} | Update account by ID     |
| DELETE | /api/v1/accounts/{id} | Delete account by ID     |

## Frontend Routes

| Route           | Component              | Description              |
|-----------------|------------------------|--------------------------|
| /               | Redirect to /accounts  | Home redirect            |
| /accounts       | AccountListComponent   | List all accounts        |
| /add            | CreateAccountComponent | Create new account       |
| /update/:id     | UpdateAccountComponent | Update existing account  |
| /details/:id    | AccountDetailsComponent| View account details     |

## Account Model

The Account entity has the following fields:

- **id** (Long) - Primary key
- **firstName** (String) - Account holder's first name
- **lastName** (String) - Account holder's last name
- **cin** (String) - National ID number
- **accountNumber** (String) - Unique account number
- **agency** (String) - Bank agency
- **amount** (Long) - Account balance

## Features

- ✅ Full CRUD operations
- ✅ RESTful API architecture
- ✅ Angular Single Page Application
- ✅ MySQL database persistence
- ✅ Responsive UI with Bootstrap
- ✅ Exception handling
- ✅ CORS configuration

## Testing the Application

1. Ensure MySQL is running
2. Start the backend (port 8080)
3. Start the frontend (port 4200)
4. Open browser and navigate to **http://localhost:4200**
5. Use the UI to perform CRUD operations

## Troubleshooting

### Backend Issues
- Verify MySQL is running and accessible
- Check database credentials in application.properties
- Ensure port 8080 is not in use

### Frontend Issues
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`
- Ensure port 4200 is not in use

## License

This project is for educational purposes.

## Author

Developed as part of a Spring Boot + Angular course project.
