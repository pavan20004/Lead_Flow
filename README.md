# LeadFlow - Enterprise Lead Management System

**LeadFlow** is a comprehensive, full-stack Lead Management CRM application designed for modern sales teams to capture, track, assign, and convert prospective leads throughout their pipeline lifecycle.

---

## 🚀 Repository Overview

This monorepo project consists of two core applications:

```
Lead_Flow/
├── Lead_Platform/          # Spring Boot 3 Java Backend (REST APIs, Security, Data persistence)
└── lead-flow-frontend/     # React + Vite + Tailwind CSS Frontend UI
```

- **Frontend**: `lead-flow-frontend` - Interactive React application powering public landing pages, lead submission form, Kanban & Table view sales dashboard, team management, and settings.
- **Backend**: `Lead_Platform` - Java 21 Spring Boot REST API providing JWT authentication, RBAC, JPA database access, and activity audit logging.

---

## ✨ Features

- **Public Lead Capture Form**: Easy-to-use inquiry form for prospective clients to submit project details directly into the CRM pipeline (`NEW` status).
- **Public Showcase Pages**: Interactive product browser and "Why LeadFlow" comparison pages.
- **Role-Based Access Control (RBAC)**:
  - 👑 **Admin (`ROLE_ADMIN`)**: Complete control—create/edit/delete leads, reassign team ownership, manage team members, and view global activity audit logs.
  - 👤 **Member (`ROLE_MEMBER`)**: Sales workspace for updating pipeline stages and adding timestamped progress notes. Reassignment and lead deletion are restricted.
- **Lead Lifecycle Stages**: `NEW` ➔ `CONTACTED` ➔ `IN_PROGRESS` ➔ `QUALIFIED` ➔ `UNQUALIFIED` ➔ `CONVERTED` ➔ `LOST`
- **Dynamic Dashboard Views**: Toggle seamlessly between Kanban Pipeline view and detailed Table Directory view.
- **Timestamped Activity & Notes**: Full audit history recording every status transition, assignment change, and team comment.
- **Footer Attribution**: Clean text footer displaying `digitalheroesco.com`.

---

## 🔑 Demo Credentials

The backend automatically seeds pre-configured demo users on startup:

| Role | Email | Password | Permissions |
|---|---|---|---|
| 👑 **Admin** | `admin@leadflow.com` | `admin123` | Full Access (Create, Status, Assign, Delete, Team Admin) |
| 👤 **Member** | `jane@leadflow.com` | `sales123` | Sales Workspace (Status Updates, Notes, Assigned Leads) |
| 👤 **Member** | `john@leadflow.com` | `sales123` | Sales Workspace (Status Updates, Notes, Assigned Leads) |

---

## 🛠️ Technology Stack

### Backend (`Lead_Platform`)
- **Java**: 21
- **Framework**: Spring Boot 3.4.1 (Web, Security, Data JPA, Validation)
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: H2 (In-memory development database)
- **Build Tool**: Maven (`./mvnw`)

### Frontend (`lead-flow-frontend`)
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React (`lucide-react`)
- **HTTP Client**: Native Fetch API with custom service wrappers

---

## 🏁 Getting Started

### 1. Prerequisites
- **Node.js** (v18+ recommended) & `npm`
- **Java Development Kit (JDK 21)**

---

### 2. Running the Backend (`Lead_Platform`)

Navigate to the `Lead_Platform` folder and launch the Spring Boot app:

```bash
cd Lead_Platform
./mvnw spring-boot:run
```

- The API server will start on `http://localhost:8080`
- H2 Console is available at `http://localhost:8080/h2-console`

---

### 3. Running the Frontend (`lead-flow-frontend`)

In a separate terminal, navigate to `lead-flow-frontend` and start Vite dev server:

```bash
cd lead-flow-frontend
npm install
npm run dev
```

- The UI will be available at `http://localhost:5173` (or the port specified by Vite).

To build the frontend for production:
```bash
npm run build
```

---

## 🌐 Main API Endpoints

### Public Endpoints
- `POST /api/public/leads` - Submit a new inquiry from the public form

### Authentication
- `POST /api/auth/login` - Authenticate user and receive JWT bearer token
- `GET /api/auth/me` - Fetch authenticated user details

### Lead Management (Authenticated)
- `GET /api/leads` - Fetch paginated & filtered list of leads
- `GET /api/leads/{id}` - Fetch single lead details with audit logs & notes
- `POST /api/leads` - Create lead internally
- `PATCH /api/leads/{id}/status` - Update lead pipeline stage & comment
- `PATCH /api/leads/{id}/assign` - Reassign lead to team member (*Admin only*)
- `POST /api/leads/{id}/notes` - Add a timestamped note to a lead
- `DELETE /api/leads/{id}` - Delete a lead (*Admin only*)

---

## 📄 License & Attribution

Powered by **digitalheroesco.com**
