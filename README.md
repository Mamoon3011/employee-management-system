# EmployEase – Employee Management System

A full-stack employee management application using **React + Vite, Axios, Bootstrap 5, React Router, Spring Boot, and MySQL**.

## Included features

- Add employee
- View/search all employees
- View an individual employee profile
- Update employee details
- Delete employee
- Dashboard summary cards
- Input validation and readable API errors
- Centralized Axios configuration
- Responsive Bootstrap 5 interface
- MySQL configuration and Docker Compose

## Technology versions

- Java 21
- Spring Boot 3.5.7
- Spring Data JPA / Hibernate
- MySQL 8.4
- React 18
- Vite 6
- React Router 6
- Axios 1
- Bootstrap 5.3

## Folder structure

```text
employee-management-system/
├── backend/                 # Spring Boot + MySQL API
│   ├── pom.xml
│   └── src/main/...
├── frontend/                # React + Vite application
│   ├── package.json
│   └── src/...
├── docker-compose.yml
└── README.md
```

## Prerequisites

- Java 21
- Maven 3.9+ (or IntelliJ IDEA's Maven integration)
- Node.js 20+
- Docker Desktop with Docker Compose, or local MySQL 8+

## 1. Start MySQL

From the extracted project root in PowerShell:

```powershell
docker compose up -d mysql
```

Docker creates database `employee_management_db` and local development user `ems_user`.

Default local development connection:

| Setting | Value |
|---|---|
| Host | `localhost` |
| Port | `3306` |
| Database | `employee_management_db` |
| Username | `ems_user` |
| Password | `ems_password` |

These are development credentials only. Change them before sharing or deploying the application.

## 2. Run the backend

Open PowerShell in the project root:

```powershell
cd backend
mvn spring-boot:run
```

If the `mvn` command is not available, open the project in IntelliJ IDEA and run `com.employee.management.EmployeeManagementApplication`, or use the Maven tool window to run `spring-boot:run`. This starter does not include a Maven wrapper.

The MySQL database must be running before the backend starts. Spring Boot creates/updates the `employees` table automatically (`spring.jpa.hibernate.ddl-auto=update`). Spring Boot does not automatically load `.env` files; set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` in your terminal or IntelliJ Run Configuration if you need to override the development defaults.

Backend base URL: `http://localhost:8080`

### REST API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees?search=alex` | Search employees |
| GET | `/api/employees/{id}` | Get one employee |
| POST | `/api/employees` | Add an employee |
| PUT | `/api/employees/{id}` | Update an employee |
| DELETE | `/api/employees/{id}` | Delete an employee |

Example `POST /api/employees` body:

```json
{
  "firstName": "Aarav",
  "lastName": "Sharma",
  "email": "aarav.sharma@example.com",
  "phone": "9876543210",
  "department": "Engineering",
  "jobTitle": "Java Developer",
  "salary": 45000,
  "joiningDate": "2026-12-15",
  "status": "ACTIVE"
}
```

Email addresses must be unique. Status must be `ACTIVE` or `INACTIVE`.

## 3. Run the frontend

Open a second PowerShell terminal in the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

The Axios base URL is set in `frontend/src/api/axiosConfig.js`. To override it, copy `frontend/.env.example` to `frontend/.env` and edit `VITE_API_BASE_URL`.

## 4. Suggested run order

1. Start Docker Desktop (if using Docker MySQL).
2. Run `docker compose up -d mysql` from the root folder.
3. Start the Spring Boot backend on port 8080.
4. Start the Vite frontend on port 5173.
5. Add an employee, open the profile, update it, and test deletion.
6. To verify the optimized frontend build, run `npm run build` from the `frontend` folder.

## Important notes

- The archive includes the full frontend and backend source code.
- This is a local-development starter, not a production-hardened deployment.
- Authentication/JWT, role-based access, attendance, leave management, payroll, and audit logging are not included yet and can be implemented as future modules.
- Do not commit real passwords or production secrets to Git.
