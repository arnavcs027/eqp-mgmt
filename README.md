# Equipment Management System

A full-stack web application to manage equipment and their maintenance lifecycle.

## Tech Stack

| Layer    | Technology                     |
|----------|-------------------------------|
| Frontend | React 18, Vite, Tailwind CSS, shadcn/ui (Radix UI) |
| Backend  | Spring Boot 3.2, Java 17, Spring Data JPA |
| Database | PostgreSQL                     |

---

## Project Structure

```
/
├── backend/      # Spring Boot application
├── frontend/     # React + Vite application
└── db/           # SQL schema and seed data
```

---

## Prerequisites

- **Java 17+**
- **Maven 3.8+**
- **Node.js 18+**
- **PostgreSQL 14+**

---

## Database Setup

1. Create the database:

```sql
CREATE DATABASE equipment_db;
```

2. Run the schema (from the project root):

```bash
psql -U postgres -d equipment_db -f db/schema.sql
```

This will create all tables and seed the `equipment_types` table with default values.

> **Note:** Equipment types are managed exclusively in the database. No code changes are required to add, edit, or remove types.

---

## Backend Setup

1. Navigate to the backend folder:

```bash
cd backend
```

2. Update database credentials if needed in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/equipment_db
spring.datasource.username=postgres
spring.datasource.password=postgres
```

3. Build and run:

```bash
mvn spring-boot:run
```

The backend starts on **http://localhost:8080**.

---

## Frontend Setup

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Run the dev server:

```bash
npm run dev
```

The frontend starts on **http://localhost:5173** and proxies all `/api` calls to the backend.

---

## REST API Reference

### Equipment

| Method | Endpoint                        | Description                    |
|--------|---------------------------------|--------------------------------|
| GET    | `/api/equipment`                | List all equipment (optional `?status=` filter) |
| POST   | `/api/equipment`                | Create new equipment           |
| PUT    | `/api/equipment/{id}`           | Update equipment               |
| DELETE | `/api/equipment/{id}`           | Delete equipment               |

### Maintenance

| Method | Endpoint                            | Description                        |
|--------|-------------------------------------|------------------------------------|
| POST   | `/api/maintenance`                  | Log a maintenance event            |
| GET    | `/api/equipment/{id}/maintenance`   | Get maintenance history for an item |

### Equipment Types

| Method | Endpoint                  | Description                |
|--------|---------------------------|----------------------------|
| GET    | `/api/equipment-types`    | List all equipment types   |

---

## Business Rules (Backend Enforced)

1. **Status Constraint:** Equipment cannot be set to `Active` if the Last Cleaned Date is `null` or older than 30 days. Returns HTTP 422 with a descriptive error.

2. **Maintenance Auto-Update:** When a maintenance record is created:
   - Equipment status is automatically set to `Active`
   - `lastCleanedDate` is updated to the maintenance date

---

## Additional Libraries Used

### Frontend

```bash
npm install @radix-ui/react-dialog @radix-ui/react-select @radix-ui/react-label @radix-ui/react-slot class-variance-authority clsx lucide-react tailwind-merge
```

These are used to implement shadcn/ui component patterns as required.

### Backend

- `spring-boot-starter-data-jpa` — JPA/Hibernate ORM
- `spring-boot-starter-validation` — Bean validation annotations
- `postgresql` — PostgreSQL JDBC driver
- `lombok` — Reduces boilerplate code

All backend dependencies are declared in `pom.xml` and installed via `mvn install`.

---

## Bonus Features Implemented

- **Filtering by status** via `GET /api/equipment?status=Active`

---

## Assumptions Made

- PostgreSQL runs locally on the default port 5432.
- No authentication is required for this assignment.
- The "Last Cleaned Date" field in equipment is optional for statuses other than `Active`.
- Equipment types are seeded via SQL (9 default types). New types can be added directly to the `equipment_types` table without any code changes.
