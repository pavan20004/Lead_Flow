# LeadFlow - Enterprise Lead Management Platform

LeadFlow is a full-stack Lead Management Application built for sales teams to capture, track, assign, and convert prospective leads through a structured pipeline lifecycle.

It features a public lead capture form, role-based access control (Admin & Member), real-time activity audit trail, timestamped notes, paginated/filtered REST API, automated security & lifecycle tests, and single-unit Docker/Cloud deployment configuration.

---

## 🌟 Key Features & Architecture

### 1. Public Lead Capture Form & Authenticated Workspace
- **Public Capture Form**: Unauthenticated prospects can submit project inquiries via `/api/public/leads` or the landing page UI. Each public submission auto-initializes with status `NEW` and logs a `"Lead submitted via public capture form"` activity.
- **Role-Based Access Control (RBAC)**:
  - `ROLE_ADMIN`: Full permissions (create, view all leads, update status, reassign leads to any team member, delete leads, view team members).
  - `ROLE_MEMBER`: View assigned/team leads, update pipeline status, add timestamped notes. Server & client enforce rejection (`403 Forbidden`) on reassignment or lead deletion attempts by members.

### 2. Lead Lifecycle Pipeline & Audit Trail
- **Status Pipeline Stages**: `NEW` ➔ `CONTACTED` ➔ `IN_PROGRESS` ➔ `QUALIFIED` ➔ `UNQUALIFIED` ➔ `CONVERTED` ➔ `LOST`
- **Team Assignment**: Reassign leads between sales team members.
- **Timestamped Notes**: Immutable list of team notes recording content, author name, author role, and timestamp.
- **Activity Audit Trail**: Chronological log recording every lifecycle event (lead creation, status transition, assignment, note addition).

### 3. Technology Stack
- **Backend**: Java 21, Spring Boot 3.4.1, Spring Security (JWT Stateless Authentication), Spring Data JPA, Hibernate, Bean Validation.
- **Database**: H2 (In-memory/File dev mode), configurable via environment variables for PostgreSQL/MySQL in production.
- **Frontend**: Vanilla JS (ES6+), Modern Vanilla CSS (Glassmorphism design, Inter typography, HSL badge colors, Kanban & Table view switcher).
- **Testing**: Spring Boot Test, MockMvc, JUnit 5.
- **Deployment**: Docker multi-stage build, runnable single JAR static serving.

---

## 🔑 Pre-seeded Demo Credentials

The application auto-seeds sample users and realistic leads on launch:

| Role | Email | Password | Allowed Actions |
|---|---|---|---|
| **Admin** | `admin@leadflow.com` | `admin123` | All actions (Create, Status Update, Notes, Reassign Lead, Delete Lead) |
| **Member** | `jane@leadflow.com` | `sales123` | Status Update, Add Notes, View Leads |
| **Member** | `john@leadflow.com` | `sales123` | Status Update, Add Notes, View Leads |

---

## 📚 REST API Documentation

### Base URL: `http://localhost:8080/api`

### 1. Public Lead Capture
#### `POST /api/public/leads`
Submit a lead from public capture form (No Auth Required).

**Request Body:**
```json
{
  "title": "Enterprise Cloud Migration",
  "contactName": "Sarah Jenkins",
  "contactEmail": "sarah@company.com",
  "contactPhone": "+1-555-0192",
  "company": "Global Tech",
  "estimatedValue": 50000.00,
  "source": "Website Direct",
  "initialNote": "Need quote within 48 hours."
}
```
**Response Status:** `201 Created`

---

### 2. Authentication Endpoints

#### `POST /api/auth/login`
Authenticate user credentials and obtain JWT Bearer Token.

**Request Body:**
```json
{
  "email": "admin@leadflow.com",
  "password": "admin123"
}
```
**Response Status:** `200 OK`
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "tokenType": "Bearer",
  "user": {
    "id": 1,
    "name": "Alice Admin",
    "email": "admin@leadflow.com",
    "role": "ROLE_ADMIN"
  }
}
```

#### `GET /api/auth/me`
Fetch currently authenticated user information (Requires Auth Header: `Authorization: Bearer <token>`).

---

### 3. Lead Management Endpoints (Authenticated)

#### `GET /api/leads`
Paginated and filtered query of leads.

**Query Parameters:**
- `page` (int, default `0`): Page index (0-indexed).
- `size` (int, default `10`): Number of records per page.
- `status` (string, optional): Filter by status (`NEW`, `CONTACTED`, `IN_PROGRESS`, `QUALIFIED`, `UNQUALIFIED`, `CONVERTED`, `LOST`).
- `assignedTo` (long, optional): Filter by assigned user ID.
- `search` (string, optional): Filter keyword matching title, contactName, contactEmail, or company (case-insensitive).
- `sortBy` (string, default `updatedAt`): Field to sort by.
- `sortDir` (string, default `desc`): Direction (`asc` or `desc`).

**Response Status:** `200 OK`
```json
{
  "content": [
    {
      "id": 1,
      "title": "Acme Enterprise Modernization",
      "contactName": "Robert Vance",
      "contactEmail": "robert@acme.com",
      "company": "Acme Corp",
      "estimatedValue": 45000.00,
      "status": "QUALIFIED",
      "assignedTo": {
        "id": 2,
        "name": "Jane Doe",
        "email": "jane@leadflow.com",
        "role": "ROLE_MEMBER"
      },
      "createdAt": "2026-07-24T21:50:00",
      "updatedAt": "2026-07-24T21:52:00"
    }
  ],
  "page": 0,
  "size": 10,
  "totalElements": 6,
  "totalPages": 1,
  "last": true
}
```

#### `GET /api/leads/{id}`
Fetch single lead details including full timestamped notes and activity audit trail.

**Response Status:** `200 OK` / `404 Not Found`

#### `POST /api/leads`
Create a new lead internally (Requires `ROLE_ADMIN` or `ROLE_MEMBER`).

**Response Status:** `201 Created`

#### `PATCH /api/leads/{id}/status`
Update lead status pipeline stage and optionally attach a comment.

**Request Body:**
```json
{
  "status": "QUALIFIED",
  "comment": "Proposal accepted during sales call"
}
```
**Response Status:** `200 OK`

#### `PATCH /api/leads/{id}/assign`
Reassign lead to another team member (**Requires `ROLE_ADMIN`**). Non-admins receive `403 Forbidden`.

**Request Body:**
```json
{
  "assignedToUserId": 3
}
```
**Response Status:** `200 OK` / `403 Forbidden`

#### `POST /api/leads/{id}/notes`
Add a timestamped note to a lead.

**Request Body:**
```json
{
  "content": "Follow-up demo scheduled for next Tuesday at 2 PM EST."
}
```
**Response Status:** `201 Created`

#### `DELETE /api/leads/{id}`
Delete lead (**Requires `ROLE_ADMIN`**). Non-admins receive `403 Forbidden`.

**Response Status:** `204 No Content` / `403 Forbidden`

---

## 🛠️ Local Development & Running

### Prerequisites
- JDK 21
- Maven (or bundled `./mvnw`)

### Step 1: Run the Server
```powershell
$env:JAVA_HOME="C:\Program Files\Java\jdk-21"
$env:Path="C:\Program Files\Java\jdk-21\bin;" + $env:Path
.\mvnw.cmd spring-boot:run
```

### Step 2: Open Application
Navigate to `http://localhost:8080` in your web browser.

---

## 🧪 Automated Testing

Run the integration & security unit test suite:
```powershell
$env:JAVA_HOME="C:\Program Files\Java\jdk-21"
$env:Path="C:\Program Files\Java\jdk-21\bin;" + $env:Path
.\mvnw.cmd test
```

### Covered Test Cases:
1. `publicLeadSubmission_succeedsWithoutAuth`: Public submission allowed without JWT.
2. `protectedEndpoint_returns401WhenUnauthenticated`: Accessing `/api/leads` without JWT returns `401 Unauthorized`.
3. `memberRole_attemptingAdminReassignmentOrDelete_returns403Forbidden`: Server rejects member reassignment/deletion with `403 Forbidden`.
4. `adminRole_executingReassignment_succeeds`: Admin successful lead reassignment.
5. `coreFlow1_publicCaptureToAdminAssignment`: Full E2E flow from public capture to admin paginated query & assignment.
6. `coreFlow2_memberStatusUpdateNotesAndActivityTrail`: Full E2E flow from member login, status transition, timestamped note logging, and verifying activity trail.

---

## 🚀 Deployment Guide (Free Tier Ready)

### Option 1: Docker / Docker Compose
Build and launch container locally or on any cloud server with Docker:
```bash
docker-compose up --build -d
```

### Option 2: Deploy to Render / Railway / Fly.io
1. Push repository to GitHub.
2. Connect repository on Render / Railway.
3. Select **Docker Runtime** or **Java 21 Runtime**.
4. Set Build Command: `./mvnw clean package -DskipTests`
5. Set Start Command: `java -jar target/Lead_Platform-0.0.1-SNAPSHOT.jar`
6. Set Environment Variables:
   - `PORT`: `8080`
   - `SPRING_PROFILES_ACTIVE`: `prod`
