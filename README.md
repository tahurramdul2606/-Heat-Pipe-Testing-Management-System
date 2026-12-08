# Heat Pipe Testing Management System

A full-stack web application developed to digitize and streamline heat pipe testing operations. The system provides a centralized platform to manage testing batches, maintain individual heat pipe specifications, record experimental measurements, and generate testing reports.

Built using **React, Java Spring Boot, and MySQL**, the application helps organize testing data, reduce manual recordkeeping, and simplify report management.

## Application Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Batch Management
![Batch Management](screenshots/batchManagement.png)
![Batch Management](screenshots/batchManagement2.png)

### Batch Details
![Heat Pipe Details](screenshots/hpDetail.png)

### Add Heatpipe
![Add Heat Pipe](screenshots/addHeatpipe.png)

### Add Testing Data
![Add Testing Data](screenshots/addTestData.png)
![Add Testing Data](screenshots/addTestData2.png)

### Testing History
![Testing History](screenshots/testHistory.png)

## Features

- **Dashboard:** View total batches, heat pipes, testing records, and recent activities.
- **Batch Management:** Create and manage testing batches with automatically generated batch numbers.
- **Heat Pipe Management:** Add multiple heat pipes to a batch and maintain individual pipe specifications.
- **Testing Data Management:** Record power, voltage, current, temperature readings, angle, and test duration.
- **Automatic Calculations:** Calculate temperature difference using ΔT = T1 − T2.
- **Automatic Numbering:** Generate batch, pipe, and test numbers automatically.
- **Testing History:** View, search, filter, edit, and delete testing records.
- **Report Export:** Export filtered testing records to Excel (.xlsx), CSV, and printable reports.
- **Data Validation:** Validate incoming data and handle API errors.

## Technology Stack

### Frontend
- React 19
- Vite
- JavaScript
- React Router
- React Icons
- CSS / Bootstrap

### Backend
- Java 21
- Spring Boot 4.2
- Spring Data JPA
- Hibernate
- REST APIs
- Maven

### Database
- MySQL 8

## Project Structure

```text
Heat-Pipe-Testing-Management-System/
│
├── backend/
│   └── heat-pipe-testing-backend/
│       ├── src/
│       │   └── main/
│       │       ├── java/
│       │       └── resources/
│       └── pom.xml
│
├── frontend/
│   └── heat-pipe-testing-frontend/
│       ├── public/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── services/
│       │   └── styles/
│       └── package.json
│
├── database/
│   └── hp_db.sql
│
├── sampleData/
│   └── heat-pipe-testing-report.xlsx
│
├── screenshots/
│
├── .gitignore
└── README.md
```

## Database Design

The application uses three primary tables:

| Table | Description |
|---|---|
| `batches` | Stores batch information, pipe diameter, and numbering counters. |
| `heat_pipes` | Stores individual heat pipe specifications. |
| `test_records` | Stores experimental measurements and testing results. |

### Relationships

- One batch can contain multiple heat pipes.
- One heat pipe can have multiple testing records.
- Pipe numbers are maintained within their respective batches.
- Test numbers are generated sequentially within each batch.
- Temperature difference (ΔT) is calculated automatically by the database.

## Getting Started

### Prerequisites

Install the following before running the application:

- Node.js and npm
- Java 21
- Maven
- MySQL 8
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/tahurramdul2606/-Heat-Pipe-Testing-Management-System.git
cd -Heat-Pipe-Testing-Management-System
```

### 2. Set Up the Database

Create the database:

```sql
CREATE DATABASE hp_report;
```

Import or execute the SQL schema provided in:

```text
database/hp_db.sql
```

### 3. Configure the Backend

Open:

```text
backend/heat-pipe-testing-backend/src/main/resources/application.properties
```

Configure your local MySQL connection details, including:

- Database URL
- MySQL username
- MySQL password

**Important:** Never commit real database credentials or other secrets to GitHub.

### 4. Run the Backend

Open a terminal in the backend directory:

```bash
cd backend/heat-pipe-testing-backend
mvn spring-boot:run
```

Backend runs at:

```text
http://localhost:8080
```

### 5. Run the Frontend

Open another terminal in the frontend directory:

```bash
cd frontend/heat-pipe-testing-frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/batches` | Create a batch |
| GET | `/api/batches` | Get all batches |
| GET | `/api/batches/{id}` | Get batch details |
| POST | `/api/batches/{id}/pipes` | Add a heat pipe |
| GET | `/api/batches/{id}/pipes` | Get batch pipes |
| GET | `/api/pipes/{id}` | Get pipe details |
| POST | `/api/batches/{id}/tests` | Add a testing record |
| GET | `/api/batches/{id}/tests` | Get batch testing records |
| GET | `/api/pipes/{id}/tests` | Get pipe testing records |
| PUT | `/api/batches/{id}/tests/{testId}` | Update a testing record |
| DELETE | `/api/batches/{id}/tests/{testId}` | Delete a testing record |

## Future Enhancements

- PDF testing report generation.
- Advanced report templates and data visualization.
- User authentication and role-based access control.
- Cloud deployment.

## Author

**Tahur Meheralli Ramdul**

Java Full Stack Developer | B.Tech Computer Science

[LinkedIn](https://www.linkedin.com/in/tahur-ramdul-629bb2237)

---

*Built to simplify and digitize heat pipe testing management.*