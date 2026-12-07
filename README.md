# Heat Pipe Testing Management System

A full-stack web application designed to digitize and manage heat pipe testing operations. The system enables users to organize testing batches, manage heat pipe specifications, record experimental measurements, and review testing history through a centralized dashboard.

## Features

- **Dashboard:** View total batches, heat pipes, testing records, and recent activities.
- **Batch Management:** Create and manage testing batches with automatically generated batch numbers.
- **Heat Pipe Management:** Add multiple heat pipes to a batch and maintain individual pipe specifications.
- **Testing Data Management:** Record temperature readings, power, voltage, current, angle, and test duration.
- **Automatic Calculations:** Calculate temperature difference (ΔT = T1 − T2) automatically.
- **Testing Reports:** Search, filter, view, edit, delete, and export testing records.
- **Automatic Numbering:** Generate unique batch, pipe, and test numbers.
- **Data Validation:** Validate incoming data and handle API errors.

## Technology Stack

**Frontend**
- React 19
- Vite
- JavaScript
- React Router
- React Icons
- CSS / Bootstrap

**Backend**
- Java 21
- Spring Boot 4.2
- Spring Data JPA
- Hibernate
- REST APIs
- Maven

**Database**
- MySQL 8

## Project Structure

```text
Heat-Pipe-Testing-Management-System/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
├── .gitignore
└── README.md
```

## Database Design

The application uses three primary tables:

- **batches:** Stores batch information and numbering counters.
- **heat_pipes:** Stores individual heat pipe specifications.
- **test_records:** Stores experimental measurements and testing results.

Relationships:

- One batch can contain multiple heat pipes.
- One heat pipe can have multiple testing records.
- Test numbers are generated sequentially within each batch.

## Getting Started

### Prerequisites

- Node.js and npm
- Java 21
- Maven
- MySQL 8
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Heat-Pipe-Testing-Management-System
```

### 2. Set Up the Database

Create the MySQL database:

```sql
CREATE DATABASE hp_report;
```

Execute the database schema provided in the project setup.

### 3. Configure the Backend

Open:

`backend/src/main/resources/application.properties`

Configure your local MySQL username and password.

Never commit real database credentials to GitHub.

### 4. Run the Backend

```bash
cd backend
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 5. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/batches` | Create batch |
| GET | `/api/batches` | Get all batches |
| GET | `/api/batches/{id}` | Get batch details |
| POST | `/api/batches/{id}/pipes` | Add heat pipe |
| GET | `/api/batches/{id}/pipes` | Get batch pipes |
| GET | `/api/pipes/{id}` | Get pipe details |
| POST | `/api/batches/{id}/tests` | Add testing record |
| GET | `/api/batches/{id}/tests` | Get batch testing records |
| GET | `/api/pipes/{id}/tests` | Get pipe testing records |
| PUT | `/api/batches/{id}/tests/{testId}` | Update testing record |
| DELETE | `/api/batches/{id}/tests/{testId}` | Delete testing record |

## Future Enhancements

- Professional PDF testing report generation.
- Advanced report templates and data visualization.
- User authentication and role-based access.
- Cloud deployment.

## Author

**Tahur Meheralli Ramdul**

Java Full Stack Developer | B.Tech Computer Science

[LinkedIn](https://www.linkedin.com/in/tahur-ramdul-629bb2237)

---

*Built to simplify and digitize heat pipe testing management.*
